# Evidence for each read

Each row gives one grade for a question and repository under the
[reading rule](../READING.md#grading). A dagger indicates a truncated
excerpt. The links point to the full file at the revision used for
that read. Later text did not enter the assessment. Labels identify
the same reads in the [paired outcomes](RESULTS.md).

## Question 84056

[Request](https://softwarerecs.stackexchange.com/q/84056) · Call REST endpoints from a Python client. Access an endpoint by attribute or method on the client with arguments, without assembling its URL for each call.

| Read | Source | Grade | What the excerpt establishes |
| --- | --- | --- | --- |
| J05 | [mcustiel/phiremock-client](https://github.com/mcustiel/phiremock-client/blob/399f65ab9ca906cefef5e47c532ae121fe379d47/README.md#L3) [L9-14](https://github.com/mcustiel/phiremock-client/blob/399f65ab9ca906cefef5e47c532ae121fe379d47/README.md#L9-L14) † | unshown | The Phiremock client uses PHP and a PSR-18 client. No Python calls are shown. |
| J16 | [bkryza/decorest](https://github.com/bkryza/decorest/blob/19c00eab6825328b4915157ca98b3beda8dd901b/README.rst#L19) [L30-34](https://github.com/bkryza/decorest/blob/19c00eab6825328b4915157ca98b3beda8dd901b/README.rst#L30-L34) [L41-50](https://github.com/bkryza/decorest/blob/19c00eab6825328b4915157ca98b3beda8dd901b/README.rst#L41-L50) † | full | A Python REST client takes a base URL once and calls a sub-breed endpoint with a breed argument. |
| J26 | [proycon/clam](https://github.com/proycon/clam/blob/87868d4fa645f27695d133bdedc1147b4918392c/README.rst#L44-L50) [L59-63](https://github.com/proycon/clam/blob/87868d4fa645f27695d133bdedc1147b4918392c/README.rst#L59-L63) [L133](https://github.com/proycon/clam/blob/87868d4fa645f27695d133bdedc1147b4918392c/README.rst#L133) | unshown | The REST service and a client library are mentioned. The excerpt gives no outbound REST call using that Python client. |
| J36 | [gearplug/dynamics365crm-python](https://github.com/gearplug/dynamics365crm-python/blob/80344a032ea9883a52b2543ce80bb62a0c682273/README.md#L1-L3) [L21-25](https://github.com/gearplug/dynamics365crm-python/blob/80344a032ea9883a52b2543ce80bb62a0c682273/README.md#L21-L25) [L84-105](https://github.com/gearplug/dynamics365crm-python/blob/80344a032ea9883a52b2543ce80bb62a0c682273/README.md#L84-L105) | full | The Python wrapper sets a tenant URL once and shows contact Web API resource methods taking IDs and fields. |
| J44 | [tableau/server-client-python](https://github.com/tableau/server-client-python/blob/956877d72b51ab46ab9b6d1110d1c9fbdd2483fd/README.md#L1-L12) | partial | The Tableau Python library calls a REST API. The excerpt lists operations without showing method arguments. |

## Question 32563

[Request](https://softwarerecs.stackexchange.com/q/32563) · Provide a resizable terminal on Windows for Bash or Git Bash. Support colored terminal output in that host. Window resizing and colors both need evidence.

| Read | Source | Grade | What the excerpt establishes |
| --- | --- | --- | --- |
| J17 | [nine-lives-later/go-windows-terminal-sequences](https://github.com/nine-lives-later/go-windows-terminal-sequences/blob/f4a781642fc38fd8655bcaf61e839053319291e5/README.md#L1-L7) | unshown | A Go library enables console colors. A resizable Bash terminal is unspecified. |
| J19 | [josephivgi/jagents-terminal](https://github.com/josephivgi/jagents-terminal/blob/dabfdfaf51c66c125a7e4db7f63ebbbf1b3cb079/README.md#L3-L5) [L35-39](https://github.com/josephivgi/jagents-terminal/blob/dabfdfaf51c66c125a7e4db7f63ebbbf1b3cb079/README.md#L35-L39) [L48](https://github.com/josephivgi/jagents-terminal/blob/dabfdfaf51c66c125a7e4db7f63ebbbf1b3cb079/README.md#L48) | unshown | Windows shell panes have movable dividers. Resizing a Bash window is unspecified. |
| J20 | [mintty/wsltty](https://github.com/mintty/wsltty/blob/ec0b5560ee6b75581d60dfe7bd612e404a297053/README.md#L1) [L215](https://github.com/mintty/wsltty/blob/ec0b5560ee6b75581d60dfe7bd612e404a297053/README.md#L215) [L341](https://github.com/mintty/wsltty/blob/ec0b5560ee6b75581d60dfe7bd612e404a297053/README.md#L341) † | unshown | The WSL terminal can launch Bash. The excerpt gives no window resizing instructions or claim. |
| J29 | [alacritty/alacritty](https://github.com/alacritty/alacritty/blob/407c3980a89f5e938d0bc3facfa2222fe0af2a79/README.md#L14-L18) [L54](https://github.com/alacritty/alacritty/blob/407c3980a89f5e938d0bc3facfa2222fe0af2a79/README.md#L54) | unshown | The terminal supports Windows. The excerpt gives no Bash window resizing example or claim. |
| J51 | [g6ai/dotfiles](https://github.com/g6ai/dotfiles/blob/778a2288c9602426d4e726adfd01fb017b009ea6/README.md#L7) [L48-51](https://github.com/g6ai/dotfiles/blob/778a2288c9602426d4e726adfd01fb017b009ea6/README.md#L48-L51) [L77-78](https://github.com/g6ai/dotfiles/blob/778a2288c9602426d4e726adfd01fb017b009ea6/README.md#L77-L78) | unshown | Shell templates and emulator preferences give no Windows Bash window resizing instructions. |

## Question 55671

[Request](https://softwarerecs.stackexchange.com/q/55671) · Expand user-defined macros to generate HTML or other text. Substitute an argument into two positions in the same expansion, such as a URL in both the link destination and the text.

| Read | Source | Grade | What the excerpt establishes |
| --- | --- | --- | --- |
| J13 | [aswinraaj2004/mini-c-preprocessor](https://github.com/aswinraaj2004/mini-c-preprocessor/blob/bbc358905697555fd70c0af8dca0d47aaf691853/README.md#L5-L7) [L17-18](https://github.com/aswinraaj2004/mini-c-preprocessor/blob/bbc358905697555fd70c0af8dca0d47aaf691853/README.md#L17-L18) | partial | The preprocessor expands macros with arguments. There is no example of reusing one argument. |
| J21 | [fyngyrz/aa_macro](https://github.com/fyngyrz/aa_macro/blob/34f09ebbefd1c02fd31366dd17de2f7c0f6f877f/README.md#L85-L99) [L164-172](https://github.com/fyngyrz/aa_macro/blob/34f09ebbefd1c02fd31366dd17de2f7c0f6f877f/README.md#L164-L172) | partial | A style tests and uses its input in a conditional. Each shown result emits one value without duplicating the input in the output. |
| J39 | [pallet/thread-expr](https://github.com/pallet/thread-expr/blob/8db8f9cbf0d1ebf6945e2312c8d46d8191a68c5c/README.md#L3) [L14-36](https://github.com/pallet/thread-expr/blob/8db8f9cbf0d1ebf6945e2312c8d46d8191a68c5c/README.md#L14-L36) | unshown | The Clojure macros transform threading expressions. Text generation from user-defined macros is unspecified. |
| J41 | [yasuo-ozu/template_quote](https://github.com/yasuo-ozu/template_quote/blob/9770b7bba6caaca5dc668a91cd80eec2854b3860/README.md#L28-L35) [L299-305](https://github.com/yasuo-ozu/template_quote/blob/9770b7bba6caaca5dc668a91cd80eec2854b3860/README.md#L299-L305) [L461-464](https://github.com/yasuo-ozu/template_quote/blob/9770b7bba6caaca5dc668a91cd80eec2854b3860/README.md#L461-L464) | partial | Rust templates emit token text with repeated loop values. The user-defined macro example ignores its argument. |
| J49 | [go-tex/tex](https://github.com/go-tex/tex/blob/5b0560a716545d191cfa341c16dc4e93a900ce02/README.md#L7-L11) [L30-32](https://github.com/go-tex/tex/blob/5b0560a716545d191cfa341c16dc4e93a900ce02/README.md#L30-L32) | partial | The processor expands user macros with arguments into HTML. Repeated use of one argument is unspecified. |

## Question 52578

[Request](https://softwarerecs.stackexchange.com/q/52578) · Write a new wiki page or dictionary entry through an API. Explicitly support Wiktionary as a write target. Looking up or parsing entries alone does not qualify.

| Read | Source | Grade | What the excerpt establishes |
| --- | --- | --- | --- |
| J02 | [derbeth/perlwiki](https://github.com/derbeth/perlwiki/blob/eea08b63eace4b758a796e449f8b99d72e786382/README.md#L29) [L40-54](https://github.com/derbeth/perlwiki/blob/eea08b63eace4b758a796e449f8b99d72e786382/README.md#L40-L54) [L97-101](https://github.com/derbeth/perlwiki/blob/eea08b63eace4b758a796e449f8b99d72e786382/README.md#L97-L101) | unshown | The scripts add pronunciations on Wiktionary. Creating a new entry is unspecified. |
| J04 | [lingua-libre/lingua-libre-bot](https://github.com/lingua-libre/lingua-libre-bot/blob/aeb44d8de15ca7b3e7cf375d7b9da5c16f8e5dfe/README.md#L4-L14) [L37-45](https://github.com/lingua-libre/lingua-libre-bot/blob/aeb44d8de15ca7b3e7cf375d7b9da5c16f8e5dfe/README.md#L37-L45) | unshown | The bot applies recording updates to selected wikis. No new page operation is shown. |
| J34 | [thomaspeklak/node-wiki](https://github.com/thomaspeklak/node-wiki/blob/5197894e97cc05cc3ebef86567d1130cb8f0fd9f/README.md#L9-L11) [L20](https://github.com/thomaspeklak/node-wiki/blob/5197894e97cc05cc3ebef86567d1130cb8f0fd9f/README.md#L20) | unshown | Editing in the browser creates a local wiki page. An API for doing this is unspecified. |
| J38 | benwing4/wingerbot | unavailable | no_excerpt |
| J40 | [droher/etymology-db](https://github.com/droher/etymology-db/blob/35bf42b83b5911e7778e3ed0d0837dc9d12537f9/README.md#L6-L11) [L32](https://github.com/droher/etymology-db/blob/35bf42b83b5911e7778e3ed0d0837dc9d12537f9/README.md#L32) | unshown | Wiktionary is the source of parsed etymologies. No write operation is shown. |

## Question 91922

[Request](https://softwarerecs.stackexchange.com/q/91922) · Make bootable USB media from a Linux ISO. The tool runs on Windows. A Linux-only utility or copying files to an ordinary drive does not qualify.

| Read | Source | Grade | What the excerpt establishes |
| --- | --- | --- | --- |
| J22 | [slacka/woeusb](https://github.com/slacka/woeusb/blob/e3ff7ddd64f6a9ff7fec426de15fcd66d3dc7d9e/README.md#L1-L11) [L15-19](https://github.com/slacka/woeusb/blob/e3ff7ddd64f6a9ff7fec426de15fcd66d3dc7d9e/README.md#L15-L19) | unshown | The migration notice points to successor projects without documenting boot media from a Linux ISO. |
| J23 | [mexit/multios-usb](https://github.com/mexit/multios-usb/blob/fa8040b89074dba44875a389f36b0373136f6f11/README.md#L3) [L13](https://github.com/mexit/multios-usb/blob/fa8040b89074dba44875a389f36b0373136f6f11/README.md#L13) [L94-104](https://github.com/mexit/multios-usb/blob/fa8040b89074dba44875a389f36b0373136f6f11/README.md#L94-L104) | full | Windows installation and subsequent USB boot from Linux ISO files are documented. |
| J24 | [nguyentumine/aio-boot](https://github.com/nguyentumine/aio-boot/blob/8ba119ec5b27ea4038821aae3989054a171ab5fe/README.md#L1) [L37-38](https://github.com/nguyentumine/aio-boot/blob/8ba119ec5b27ea4038821aae3989054a171ab5fe/README.md#L37-L38) [L50](https://github.com/nguyentumine/aio-boot/blob/8ba119ec5b27ea4038821aae3989054a171ab5fe/README.md#L50) | full | The Windows multiboot USB creator lists Linux ISO boot. |
| J32 | [mbusb/multibootusb](https://github.com/mbusb/multibootusb/blob/fa89b28f27891a9ce8d6e2a5737baa2e6ee83dfd/README.md#L8-L12) [L18-20](https://github.com/mbusb/multibootusb/blob/fa89b28f27891a9ce8d6e2a5737baa2e6ee83dfd/README.md#L18-L20) [L28-32](https://github.com/mbusb/multibootusb/blob/fa89b28f27891a9ce8d6e2a5737baa2e6ee83dfd/README.md#L28-L32) | full | The Windows build creates bootable Linux USB media and writes ISO images. |
| J35 | [vashukarn/windowriter](https://github.com/vashukarn/windowriter/blob/61e3805854c7a2078522ed0e96fc51115272e633/README.md#L6) [L16](https://github.com/vashukarn/windowriter/blob/61e3805854c7a2078522ed0e96fc51115272e633/README.md#L16) [L35](https://github.com/vashukarn/windowriter/blob/61e3805854c7a2078522ed0e96fc51115272e633/README.md#L35) | contradicted | The writer requires a Windows installer layout on the source image, conflicting with the Linux ISO requirement. |
| J42 | [ventoy/ventoy](https://github.com/ventoy/ventoy/blob/a54d7d296a4045dc019fee477dcf33eaa97ac7ef/README.md#L14-L21) [L25-30](https://github.com/ventoy/ventoy/blob/a54d7d296a4045dc019fee477dcf33eaa97ac7ef/README.md#L25-L30) [L88-89](https://github.com/ventoy/ventoy/blob/a54d7d296a4045dc019fee477dcf33eaa97ac7ef/README.md#L88-L89) | partial | Linux ISO boot is documented. The tested OS list does not identify Windows as the host for creating the USB. |

## Question 53422

[Request](https://softwarerecs.stackexchange.com/q/53422) · Serialize nested JSON-like data with native binary values. When there are no binary values, the wire format is valid JSON. Base64 inside ordinary JSON does not qualify.

| Read | Source | Grade | What the excerpt establishes |
| --- | --- | --- | --- |
| J09 | [victorqueiroz/binobject](https://github.com/victorqueiroz/binobject/blob/7fa1812be0e6202dda43706f5c014b415d5b9b9b/README.md#L3) [L15-24](https://github.com/victorqueiroz/binobject/blob/7fa1812be0e6202dda43706f5c014b415d5b9b9b/README.md#L15-L24) | partial | An object containing an array of records with binary buffers round-trips. The format without binary values is unspecified. |
| J11 | [wader/fq](https://github.com/wader/fq/blob/8277a0dd22b755d06c24cad3fab931a71f4978b2/README.md#L13-L24) [L176](https://github.com/wader/fq/blob/8277a0dd22b755d06c24cad3fab931a71f4978b2/README.md#L176) | unshown | Decoding nested formats and converting text formats do not show encoding a nested value with binary fields. |
| J14 | [neurojson/jnifti](https://github.com/neurojson/jnifti/blob/314201b5a5adc27b6b244bf8266e4af227044312/README.md#L5-L8) [L15-16](https://github.com/neurojson/jnifti/blob/314201b5a5adc27b6b244bf8266e4af227044312/README.md#L15-L16) | unshown | The specification guide identifies a scientific data format without showing nested binary fields. |
| J28 | [qicosmos/iguana](https://github.com/qicosmos/iguana/blob/5052ec228241d42bb23c010becaaa1319ca82992/README.md#L22-L29) [L479-485](https://github.com/qicosmos/iguana/blob/5052ec228241d42bb23c010becaaa1319ca82992/README.md#L479-L485) [L492-512](https://github.com/qicosmos/iguana/blob/5052ec228241d42bb23c010becaaa1319ca82992/README.md#L492-L512) † | partial | The protobuf examples separately document a repeated field and a bytes field. A JSON fallback is unspecified. |
| J48 | [alexellis/minio-kv](https://github.com/alexellis/minio-kv/blob/20e997567ad2d1d74415cae86cac159039fdaffe/README.md#L3) [L7-23](https://github.com/alexellis/minio-kv/blob/20e997567ad2d1d74415cae86cac159039fdaffe/README.md#L7-L23) | unshown | The API stores JSON objects and binary blobs separately. A nested binary field is unspecified. |

## Question 3319

[Request](https://softwarerecs.stackexchange.com/q/3319) · Show a custom desktop notification on Windows. Allow a caller to supply the message via a command line or programming API.

| Read | Source | Grade | What the excerpt establishes |
| --- | --- | --- | --- |
| J01 | [adriankeenan/console-toast-8](https://github.com/adriankeenan/console-toast-8/blob/01a8c1b37b758cbc371a1377f7d82aa2da83313d/README.md#L3-L6) [L18-23](https://github.com/adriankeenan/console-toast-8/blob/01a8c1b37b758cbc371a1377f7d82aa2da83313d/README.md#L18-L23) [L38-42](https://github.com/adriankeenan/console-toast-8/blob/01a8c1b37b758cbc371a1377f7d82aa2da83313d/README.md#L38-L42) | full | The Windows toast command takes a template, a title and text lines. |
| J06 | [go-toast/toast](https://github.com/go-toast/toast/blob/01e6764cf0a44209189b7981cdc34284936f6891/readme.md#L3) [L14-17](https://github.com/go-toast/toast/blob/01e6764cf0a44209189b7981cdc34284936f6891/readme.md#L14-L17) [L40-43](https://github.com/go-toast/toast/blob/01e6764cf0a44209189b7981cdc34284936f6891/readme.md#L40-L43) | full | Both the command and Go object take message text for a Windows 10 toast. |
| J08 | [shanselman/toasty](https://github.com/shanselman/toasty/blob/b60d4dc251bd35014a43d24aa8271a09088354c4/README.md#L5-L10) [L18-24](https://github.com/shanselman/toasty/blob/b60d4dc251bd35014a43d24aa8271a09088354c4/README.md#L18-L24) | full | The Windows command takes a message and an optional title. |
| J15 | [samsidparty/topnotify](https://github.com/samsidparty/topnotify/blob/e73da20d750ea2075696391032ed57a0cba66ccf/README.md#L11) [L26-32](https://github.com/samsidparty/topnotify/blob/e73da20d750ea2075696391032ed57a0cba66ccf/README.md#L26-L32) | unshown | Moving popups and changing sound or transparency leave creation of a new message unspecified. |
| J18 | [777genius/agent-notifications](https://github.com/777genius/agent-notifications/blob/19b4e23650645d97f7a593c3e2a491921dea9360/README.md#L33) [L91](https://github.com/777genius/agent-notifications/blob/19b4e23650645d97f7a593c3e2a491921dea9360/README.md#L91) [L102](https://github.com/777genius/agent-notifications/blob/19b4e23650645d97f7a593c3e2a491921dea9360/README.md#L102) | partial | Windows desktop alerts can include project or session context. The excerpt does not show a message argument. |
| J31 | ustayready/casperstager | unavailable | no_excerpt |

## Question 76766

[Request](https://softwarerecs.stackexchange.com/q/76766) · Build or export a manual from multiple chapters. Reuse a chapter across different manuals from one source rather than duplicating the chapter text.

| Read | Source | Grade | What the excerpt establishes |
| --- | --- | --- | --- |
| J12 | [redhat-documentation/modular-docs](https://github.com/redhat-documentation/modular-docs/blob/8c77a75295affc4748f1f6701c070c662fab57a2/README.md#L38-L48) [L59-65](https://github.com/redhat-documentation/modular-docs/blob/8c77a75295affc4748f1f6701c070c662fab57a2/README.md#L59-L65) | partial | The book has a master file, topic files and a local build. Common attributes do not establish reuse of chapter text. |
| J25 | [saard00/ai-youtube-shorts-generator](https://github.com/saard00/ai-youtube-shorts-generator/blob/b4fea54df4fbbcb0250581332f7522e916da538f/README.md#L1-L6) [L304](https://github.com/saard00/ai-youtube-shorts-generator/blob/b4fea54df4fbbcb0250581332f7522e916da538f/README.md#L304) | unshown | The workflow produces short videos. No manual or chapters are shown. |
| J27 | [hobnilre/rust-sim-the-book](https://github.com/hobnilre/rust-sim-the-book/blob/bab7be03619a26710f4645e38ba83e62c35ee677/README.md#L3-L7) [L32-40](https://github.com/hobnilre/rust-sim-the-book/blob/bab7be03619a26710f4645e38ba83e62c35ee677/README.md#L32-L40) | partial | A chapter manifest drives a PDF build for one book. Sharing chapters across books is unspecified. |
| J30 | [redhataccess/ascii_binder](https://github.com/redhataccess/ascii_binder/blob/687f8a5fef233c9bb20a098505d32998f54ff4f3/README.adoc#L5) [L13](https://github.com/redhataccess/ascii_binder/blob/687f8a5fef233c9bb20a098505d32998f54ff4f3/README.adoc#L13) | unshown | The publisher uses one source for related documentation sets. Chapter assembly and reuse are unspecified. |
| J45 | [baklib-templates/wiki-wiki](https://github.com/baklib-templates/wiki-wiki/blob/4415db27e6f47d53780ad3a0a4f336a666295b15/README.md#L1-L5) [L22-23](https://github.com/baklib-templates/wiki-wiki/blob/4415db27e6f47d53780ad3a0a4f336a666295b15/README.md#L22-L23) [L33-36](https://github.com/baklib-templates/wiki-wiki/blob/4415db27e6f47d53780ad3a0a4f336a666295b15/README.md#L33-L36) | unshown | The template builds assets for a wiki. No multi-chapter manual build is shown. |

## Question 47773

[Request](https://softwarerecs.stackexchange.com/q/47773) · Preview SVG files. Let the viewer both zoom and pan the image.

| Read | Source | Grade | What the excerpt establishes |
| --- | --- | --- | --- |
| J03 | [mchittineni/tf-arch-diagram-generator](https://github.com/mchittineni/tf-arch-diagram-generator/blob/c438cb0a266038048da4dc8141b407f7f33c51fc/README.md#L73-L76) [L192](https://github.com/mchittineni/tf-arch-diagram-generator/blob/c438cb0a266038048da4dc8141b407f7f33c51fc/README.md#L192) † | unshown | The viewer pans and zooms a Terraform plan. SVG is an export format. |
| J07 | [bumbu/svg-pan-zoom](https://github.com/bumbu/svg-pan-zoom/blob/667095a7901677e8557b6640a8f960777118320d/README.md#L6-L11) [L173-186](https://github.com/bumbu/svg-pan-zoom/blob/667095a7901677e8557b6640a8f960777118320d/README.md#L173-L186) † | full | The browser example embeds an SVG file and attaches pan and zoom controls. |
| J46 | [angusjohnson/svgshellextensions](https://github.com/angusjohnson/svgshellextensions/blob/dbcaba1f76e88cb3709b28e1f1a5f75dabebef56/README.md#L3-L4) | partial | The Windows shell extension provides SVG previews and thumbnails. The excerpt specifies no pan or zoom controls. |
| J47 | [ufoym/html5-svg-viewer](https://github.com/ufoym/html5-svg-viewer/blob/a6f32a95bc08bb768e49e7c4a44d3979ae90eb2c/README.md#L4) [L14-20](https://github.com/ufoym/html5-svg-viewer/blob/a6f32a95bc08bb768e49e7c4a44d3979ae90eb2c/README.md#L14-L20) | full | The viewer loads external SVG files and provides zoom and pan. |
| J52 | [adobe/svg-native-viewer](https://github.com/adobe/svg-native-viewer/blob/a19070fcb784c4f63199e0da492f041baba10a9f/README.md#L5-L9) [L52-68](https://github.com/adobe/svg-native-viewer/blob/a19070fcb784c4f63199e0da492f041baba10a9f/README.md#L52-L68) | partial | The library can render SVG Native documents. The excerpt specifies no pan or zoom interaction. |

## Question 84997

[Request](https://softwarerecs.stackexchange.com/q/84997) · Filter a supplied list of words. Keep only words entirely composed of a specified set of letters, allowing repeated letters. Requiring a particular substring is insufficient.

| Read | Source | Grade | What the excerpt establishes |
| --- | --- | --- | --- |
| J10 | [prabinzz/nepali-wordlist](https://github.com/prabinzz/nepali-wordlist/blob/d07cc1dd734fb12983b0753ba6562a4c4918186b/README.md#L61-L67) [L74-83](https://github.com/prabinzz/nepali-wordlist/blob/d07cc1dd734fb12983b0753ba6562a4c4918186b/README.md#L74-L83) | partial | Filters include substrings and length. The excerpt gives no allowed alphabet rule. |
| J33 | [bennylp/kidsvoicerecognition](https://github.com/bennylp/kidsvoicerecognition/blob/8d2b030a25a632b4926122ca367b27b3ee011a07/README.md#L4-L9) | unshown | The game uses voice recognition to read words. Filtering a supplied list is unspecified. |
| J37 | [trfahim/advanced-bruteforce-password-generator](https://github.com/trfahim/advanced-bruteforce-password-generator/blob/59045dbe2022e9c74a8c6f914a9859fef2dba47f/README.md#L3) [L12-17](https://github.com/trfahim/advanced-bruteforce-password-generator/blob/59045dbe2022e9c74a8c6f914a9859fef2dba47f/README.md#L12-L17) | unshown | The program generates combinations. No filtering of supplied words is shown. |
| J43 | [sugarlabs/letters](https://github.com/sugarlabs/letters/blob/48ebf333bc761ae56333d45ba084c2161fa2c65f/README.md#L4-L10) [L21-27](https://github.com/sugarlabs/letters/blob/48ebf333bc761ae56333d45ba084c2161fa2c65f/README.md#L21-L27) | unshown | A game checks a word made by a player against a built-in dictionary. No input list filter is shown. |
| J50 | [bunkat/wordfind](https://github.com/bunkat/wordfind/blob/579ef5abb9e0e25f48f0fdb8fafda875296e692f/Readme.md#L1-L5) | unshown | A puzzle generator accepts input words and filler letters. It does not describe filtering words by those letters. |
