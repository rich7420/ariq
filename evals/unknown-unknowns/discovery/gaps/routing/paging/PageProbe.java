import static org.mybatis.dynamic.sql.SqlBuilder.select;

import java.sql.*;
import java.util.*;
import org.apache.ibatis.mapping.Environment;
import org.apache.ibatis.session.*;
import org.apache.ibatis.transaction.jdbc.JdbcTransactionFactory;
import org.apache.ibatis.datasource.unpooled.UnpooledDataSource;
import org.mybatis.dynamic.sql.SqlColumn;
import org.mybatis.dynamic.sql.SqlTable;
import org.mybatis.dynamic.sql.render.RenderingStrategies;
import org.mybatis.dynamic.sql.select.render.SelectStatementProvider;
import org.mybatis.dynamic.sql.util.mybatis3.CommonSelectMapper;

public class PageProbe {
    static final SqlTable table = SqlTable.of("page_items");
    static final SqlColumn<Integer> id = table.column("id", JDBCType.INTEGER);

    static SelectStatementProvider query(Integer limit, Integer offset) {
        var q = select(id).from(table).orderBy(id);
        var model = limit == null
                ? (offset == null ? q.build() : q.offset(offset).build())
                : (offset == null ? q.limit(limit).build() : q.limit(limit).offset(offset).build());
        return model.render(RenderingStrategies.MYBATIS3);
    }

    interface Read {
        List<Integer> ids() throws SQLException;
    }

    static void record(String prefix, String sql, List<Long> args, Read read) throws Exception {
        String row = prefix + "\t" + sql + "\t" + args + "\t";
        try {
            System.out.println(row + read.ids() + "\tOK\t0");
        } catch (Exception e) {
            Throwable cause = e;
            while (!(cause instanceof SQLException) && cause.getCause() != null) cause = cause.getCause();
            if (!(cause instanceof SQLException se)) throw e;
            System.err.println(prefix + "\t" + se.getMessage());
            System.out.println(row + "-\t" + se.getSQLState() + "\t" + se.getErrorCode());
        }
    }

    static void pair(String engine, SqlSession session, Integer limit, Integer offset) throws Exception {
        String key = engine + "\t" + limit + "\t" + offset + "\t";
        var stmt = query(limit, offset);
        var config = session.getConfiguration();
        var mapped = config.getMappedStatement(CommonSelectMapper.class.getName() + ".selectManyIntegers");
        var bound = mapped.getBoundSql(stmt);
        var params = config.newMetaObject(stmt);
        var values = bound.getParameterMappings().stream()
                .map(m -> ((Number) params.getValue(m.getProperty())).longValue()).toList();
        record(key + "mapper", bound.getSql(), values,
                () -> session.getMapper(CommonSelectMapper.class).selectManyIntegers(stmt));

        String sql = "select id from page_items order by id" + (limit == null ? "" : " limit ?")
                + (offset == null ? "" : limit == null ? " offset ? rows" : " offset ?");
        List<Long> args = new ArrayList<>();
        if (limit != null) args.add(limit.longValue());
        if (offset != null) args.add(offset.longValue());
        record(key + "jdbc", sql, args, () -> {
            try (var ps = session.getConnection().prepareStatement(sql)) {
                for (int i = 0; i < args.size(); i++) ps.setLong(i + 1, args.get(i));
                try (var rs = ps.executeQuery()) {
                    List<Integer> ids = new ArrayList<>();
                    while (rs.next()) ids.add(rs.getInt(1));
                    return ids;
                }
            }
        });
    }

    static void run(String engine, UnpooledDataSource ds) throws Exception {
        var config = new Configuration(new Environment(engine, new JdbcTransactionFactory(), ds));
        config.addMapper(CommonSelectMapper.class);
        try (var session = new SqlSessionFactoryBuilder().build(config).openSession(true);
             var st = session.getConnection().createStatement()) {
            var meta = session.getConnection().getMetaData();
            System.err.println(engine + "\t" + meta.getDatabaseProductVersion() + "\t" + meta.getDriverVersion());
            if (engine.equals("mysql")) {
                try (var rs = st.executeQuery("select @@session.sql_mode")) {
                    rs.next();
                    System.err.println("sql_mode\t" + rs.getString(1));
                }
                st.execute("create temporary table page_items (id integer primary key)");
            } else {
                st.execute("create table page_items (id integer primary key)");
            }
            for (int n = 65; n > 0; n--) st.executeUpdate("insert into page_items values (" + n + ")");
            for (Integer limit : new Integer[]{null, 1, 3, 66}) {
                for (Integer offset : new Integer[]{null, 0, 1, 22, 64, 65, 66}) {
                    pair(engine, session, limit, offset);
                }
            }
        }
    }

    public static void main(String[] args) throws Exception {
        int port = Integer.parseInt(args[0]);
        System.out.println("engine\tlimit\toffset\tmethod\tsql\tvalues\tids\tstate\tcode");
        run("hsql", new UnpooledDataSource("org.hsqldb.jdbc.JDBCDriver", "jdbc:hsqldb:mem:page", "SA", ""));
        run("mysql", new UnpooledDataSource("com.mysql.cj.jdbc.Driver",
                "jdbc:mysql://127.0.0.1:" + port + "/page_probe?useServerPrepStmts=true&openTelemetry=DISABLED",
                "page_reader", Objects.requireNonNull(System.getenv("PAGING_PASSWORD"))));
    }
}
