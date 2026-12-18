module.exports = ctx => ({
    host: "0.0.0.0",
    port: 8080,
    dest: "build",
    // 部署站点的基础路径
    base: "/",
    configureWebpack: {
        resolve: {
            alias: {
                '@assets': 'public/assets/',
                '@public': 'public/'
            }
        }
    },
    // 站点标题
    title: 'ASUS爱速固件',
    // 网站的描述
    description: 'DDNSTO 内网穿透 设备原理 远程下载 远程开机 远程桌面 远程文件管理',
    head: [
        [
            'script', { src: "/script/google-analytics.js" },
        ],
        [
            'script', { src: "https://assets.koolcenter.com/linkease-navigation-script/main.js?v=5", defer: true },
        ],
        [
            'link', { rel: 'icon', href: '/favicon.ico' }
        ],
        [
            'link', { rel: 'stylesheet', href: 'https://assets.koolcenter.com/linkease-navigation-script/main.css?v=5' }
        ]
    ],
    // 多语言
    locales: {
        '/': {
            lang: 'zh-CN',
            // title: 'DDNSTO',
            description: 'DDNSTO 内网穿透 设备原理 远程下载 远程开机 远程桌面 远程文件管理'
        },
    },
    themeConfig: {
        // 站点logo
        logo: '/image/logo1.png',
        // 页面配置
        locales: {
            // 中文
            '/': {
                label: '简体中文',
                selectText: '选择语言',
                ariaLabel: '选择语言',
                editLinkText: '此文档有误？在 GitHub 上反馈。',
                lastUpdated: '上次更新',
                nav: [
                    { text: '产品中心', link: '/' },
                    { text: '设备', link: '/zh/guide/asus/' },
                    // { text: 'FAQ', link: '/zh/guide/FAQ/' },
                    { text: 'FAQ', link: '/post/' },
                    { text: '关于我们', link: 'https://www.linkease.com/about' },
                    {
                        text: '更多产品', items: [
                            { text: 'iStoreOS', link: 'https://www.istoreos.com/' },
                            { text: 'DDNSTO', link: 'https://www.ddnsto.com/' },
                            { text: 'iStore', link: 'https://doc.linkease.com/zh/guide/istore/' },
                            { text: 'EasePi', link: 'https://easepi.linkease.com/' }

                        ]
                    },
                ],
                sidebar: {
                    '/zh/guide/asus/': [
                        {
                            title: "ASUSGO",
                            // 显示所有页面的标题链接
                            displayAllHeaders: true,
                            // 展开状态
                            collapsable: true,
                            sidebarDepth: 2,
                            children: [
                                {
                                    title: "刷机说明", collapsable: true, children: [
                                        ["flash/flash_info", "刷机术语"],
                                        ["flash/flash_prepare", "刷机准备"],
                                        ["flash/flash_start", "开始刷机"],
                                        ["flash/flash_matter", "注意事项"],
                                        ["flash/flash_command", "重要命令"]
                                    ]
                                },


                                {
                                    title: "更新日志", collapsable: true, children: [
                                        ["changelog/m_102.10_0", "R-102.10"],
                                        ["changelog/m_102.9_0", "R-102.9"],
                                        ["changelog/m_102.8_0", "R-102.8"],
                                        ["changelog/m_102.7_2", "R-102.7_2"],
                                        ["changelog/m_102.7_0", "R-102.7"],
                                        ["changelog/m_102.6_0", "R-102.6"],
                                        ["changelog/m_102.5_0", "R-102.5"],
                                        ["changelog/m_102.4_0", "R-102.4"], 
                                        ["changelog/r_388.13_2", "R-388.13_2"], 
                                        ["changelog/r_388.13_0", "R-388.13_0"], 
                                        ["changelog/r_388.12_2", "R-388.12_2"], 
                                        ["changelog/r_388.11_0", "R-388.11"], 
                                        ["changelog/r_388.10_2", "R-388.10_2"], 
                                        ["changelog/r_388.9_2", "R-388.9_2"], 
                                        ["changelog/g_388.11_0", "G-388.11_0"], 
                                        ["changelog/g_388.10_2", "G-388.10_2"], 
                                        ["changelog/g_388.9_2", "G-388.9_2"]
                                    ]
                                },
                                {
                                    title: "固件详情", collapsable: true, children: [
                                        ["firmware-a", "官方改版"],
                                        ["firmware-m", "梅林改版"],
                                    ]
                                },
                                {
                                    title: "设备详情", collapsable: true, children: [
                                        ["gt-bn96x", " GT-BN96X 八爪鱼8"],
                                        ["gt-be98_pro", "GT-BE98_PRO"],
                                        ["gt-be98", "GT-BE98"],
                                        ["gt-be96ai", "GT-BE96_AI"],
                                        ["gt-be96", "GT-BE96 八爪鱼7"],
                                        ["gs7_promax", "ROG魔盒_ProMax(GS7ProMax)"], 
                                        ["gs7_pro", "ROG魔盒_Pro(GS7Pro)"], 
                                        ["gs7_x", "ROG魔盒_X(GS-BE7200X)"],                           
                                        ["gs7_air", "ROG魔盒_Air(GS7_Air)"],                                                     
                                        ["gs7", "ROG魔盒(GS7)"],                           

                                        ["rt-be96u", "RT-BE96U"],                                        
                                        ["rt-be92u", "RT-BE92U"],                      
                                        ["rt-be88u", "RT-BE88U"],
                                        ["rt-be86u", "RT-BE86U"],
                                        ["rt-be82u", "RT-BE82U"],
                                        ["rt-be58_go", "RT-BE58_GO"],
                                        ["tx-be5000", "TX-BE5000"],

                                        ["tuf-be6500", "TUF-BE6500"],
                                        ["tuf-be3600_v2", "TUF-BE3600_V2"],                                                                                       
                                        ["tuf-be3600", "TUF-BE3600"],

                                        ["zenwifi-bt8p", "ZenWiFi-BT8P"], 
                                        ["zenwifi_bd4", "ZenWiFi-BD4"],

                                        ["gt-axe16000", "GT-AXE16000"],
                                        ["gt-ax11000_pro", "GT-AX11000_PRO"],
                                        ["gt-ax11000", "GT-AX11000"],
                                        ["gt-axe11000", "GT-AXE11000"],
                                        ["gt-ax6000", "GT-AX6000"],
                                        ["gt6", "ROG魔方幻(GT6)"],

                                        ["rt-ax92u", "RT-AX92U"],
                                        ["rt-ax89x", "RT-AX89X"],
                                        ["rt-ax88u_pro", "RT-AX88U_PRO"],
                                        ["rt-ax88u", "RT-AX88U"],
                                        ["rt-ax86u_pro", "RT-AX86U_PRO"],
                                        ["rt-ax86u", "RT-AX86U"],
                                        ["rt-ax82u_v2", "RT-AX82U_V2"],                           
                                        ["rt-ax82u", "RT-AX82U"],
                                
                                        ["rt-ax68u", "RT-AX68U"],
                                        ["rt-ax58u_v2", "RT-AX58U_V2"],
                                        ["rt-ax58u", "RT-AX58U"],
                                        ["rt-ax57_go", "RT-AX57_GO"],
                                        ["rt-ax57", "RT-AX57"],
                                        ["rt-ax56u_v2", "RT-AX56U_V2"],
                                        ["rt-ax56u", "RT-AX56U"],
                                        ["rt-ax5400", "RT-AX5400"],
                                        
                                        ["gt-ac5300", "GT-AC5300"],
                                        ["gt-ac2900", "GT-AC2900"],
                                        ["rt-ac5300", "RT-AC5300"],
                                        ["rt-ac88u", "RT-AC88U"],
                                        ["rt-ac3100", "RT-AC3100"],
                                        ["rt-ac86u", "RT-AC86U"],
                                        ["rt-ac68u", "RT-AC68U"],
                                                                                                                                              
                                        ["tx-ax6000", "TX-AX6000"],
                                        ["tuf-ax5400_v2", "TUF-AX5400_V2"],
                                        ["tuf-ax5400", "TUF-AX5400"],
                                        ["tuf-ax4200", "TUF-AX4200"],
                                        ["tuf-ax3000_v2", "TUF-AX3000_V2"],
                                        ["tuf-ax3000", "TUF-AX3000"],

                                        ["zenwifi-pro-xt12", "ZenWiFi-Pro-XT12"],  
                                        ["zenwifi-xt9", "ZenWiFi-XT9"],
                                        ["zenwifi-xt8", "ZenWiFi-XT8"],
                                        ["zenwifi-et8", "ZenWiFi-ET8"],
                                        ["zenwifi-xd4", "ZenWiFi-XD4"], 
                                    ]
                                },                         
                            ]
                        },
                    ],
                    
                    '/zh/guide/FAQ/': [
                        {
                            title: "FAQ",
                            // 显示所有页面的标题链接
                            displayAllHeaders: true,
                            // 展开状态
                            collapsable: true,
                            sidebarDepth: 2,
                            children: [
                                ["", "问题答疑"],
                            ]
                        },
                    ],
 				
                    '/zh/guide/about/': [
                        {
                            title: "关于我们",
                            // 显示所有页面的标题链接
                            displayAllHeaders: true,
                            // 展开状态
                            collapsable: true,
                            sidebarDepth: 2,
                            children: [
                                ["", "介绍"],
                            ]
                        },
                    ],
                }
            },
        },
        // 最后更新时间
        // lastUpdated: 'Last Updated', // string | boolean
        // 搜索
        // search: false,
        // searchMaxSuggestions: 10,
        docsRepo: 'linkease/doc.asusgo.com',
        docsDir: 'docs',
        docsBranch: 'master',
        editLinks: true,
    },
     plugins: [
        ['@vuepress/blog',
            {
                directories: [
                    {
                        id: 'post',
                        title: "FAQ",
                        dirname: '_posts',
                        path: '/post/',
                        itemPermalink: '/post/:year/:month/:day/:slug',
                        layout: "BlogLayout",
                        pagination: {
                            prevText: "上一页",
                            nextText: "下一页",
                            lengthPerPage: 10,
                            layout: "BlogLayout",
                            sorter: (prev, next) => {
                                const dayjs = require('dayjs');
                                const prevTime = dayjs(prev.frontmatter.date);
                                const nextTime = dayjs(next.frontmatter.date);
                                return prevTime - nextTime > 0 ? -1 : 1;
                            }
                        },
                    },
                ],
                frontmatters: [
                    {
                        // Unique ID of current classification
                        // Decide that the frontmatter keys will be grouped under this classification
                        id: "tag",
                        keys: ['tag', 'tags'],
                        // Path of the `entry page` (or `list page`)
                        path: '/tag/',
                        // Layout of the `entry page`
                        title: "标签",
                        // layout: "BlogLayout",
                        scopeLayout: 'BlogLayout',
                        pagination: {
                            prevText: "上一页",
                            nextText: "下一页",
                            lengthPerPage: 10,
                            layout: "BlogLayout",
                            sorter: (prev, next) => {
                                const dayjs = require('dayjs');
                                const prevTime = dayjs(prev.frontmatter.date);
                                const nextTime = dayjs(next.frontmatter.date);
                                return prevTime - nextTime > 0 ? -1 : 1;
                            }
                        },
                    },
                ],
            },
        ],
    ],
})
