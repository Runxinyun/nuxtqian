const sources = [
    {
        "context": {
            "name": "sitemap:urls",
            "description": "Set with the `sitemap.urls` config."
        },
        "urls": [],
        "sourceType": "user"
    },
    {
        "context": {
            "name": "nuxt:pages",
            "description": "Generated from your static page files.",
            "tips": [
                "Can be disabled with `{ excludeAppSources: ['nuxt:pages'] }`."
            ]
        },
        "urls": [
            {
                "loc": "/sitemap.xml",
                "_sitemap": "zh-CN"
            },
            {
                "loc": "/zh/about/contact-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/contact-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/contact-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/contact-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/contact-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/contact-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/contact-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/contact-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/contact-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/contact-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/about/contact-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/contact-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/contact-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/contact-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/contact-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/about/contact-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/contact-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/contact-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/contact-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/contact-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/contact-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/contact-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/contact-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/contact-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/contact-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/about/contact-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/contact-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/contact-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/contact-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/contact-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/about/contact",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/contact"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/contact"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/contact"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/contact"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/contact",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/contact"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/contact"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/contact"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/contact"
                    }
                ]
            },
            {
                "loc": "/en/about/contact",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/contact"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/contact"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/contact"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/contact"
                    }
                ]
            },
            {
                "loc": "/zh/about",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about"
                    }
                ]
            },
            {
                "loc": "/en/about",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about"
                    }
                ]
            },
            {
                "loc": "/zh/about/intro-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/intro-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/intro-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/intro-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/intro-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/intro-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/intro-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/intro-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/intro-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/intro-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/about/intro-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/intro-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/intro-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/intro-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/intro-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/about/intro-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/intro-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/intro-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/intro-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/intro-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/intro-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/intro-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/intro-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/intro-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/intro-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/about/intro-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/intro-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/intro-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/intro-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/intro-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/about/intro",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/intro"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/intro"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/intro"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/intro"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/intro",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/intro"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/intro"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/intro"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/intro"
                    }
                ]
            },
            {
                "loc": "/en/about/intro",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/intro"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/intro"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/intro"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/intro"
                    }
                ]
            },
            {
                "loc": "/zh/about/links-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/links-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/links-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/links-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/links-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/links-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/links-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/links-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/links-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/links-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/about/links-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/links-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/links-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/links-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/links-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/about/links-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/links-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/links-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/links-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/links-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/links-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/links-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/links-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/links-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/links-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/about/links-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/links-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/links-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/links-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/links-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/about/links",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/links"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/links"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/links"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/links"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/links",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/links"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/links"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/links"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/links"
                    }
                ]
            },
            {
                "loc": "/en/about/links",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/links"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/links"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/links"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/links"
                    }
                ]
            },
            {
                "loc": "/zh/about/template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/about/template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/about/template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/about/template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/about/template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/about/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/about/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/about/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/about/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/baseInfo-template/template1-modules/userInfo",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo-template/template1-modules/userInfo"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo-template/template1-modules/userInfo"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo-template/template1-modules/userInfo"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo-template/template1-modules/userInfo"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/baseInfo-template/template1-modules/userInfo",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo-template/template1-modules/userInfo"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo-template/template1-modules/userInfo"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo-template/template1-modules/userInfo"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo-template/template1-modules/userInfo"
                    }
                ]
            },
            {
                "loc": "/en/console/baseInfo-template/template1-modules/userInfo",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo-template/template1-modules/userInfo"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo-template/template1-modules/userInfo"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo-template/template1-modules/userInfo"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo-template/template1-modules/userInfo"
                    }
                ]
            },
            {
                "loc": "/zh/console/baseInfo-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/baseInfo-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/baseInfo-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/baseInfo-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/baseInfo-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/baseInfo-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/baseInfo",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/baseInfo",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo"
                    }
                ]
            },
            {
                "loc": "/en/console/baseInfo",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/baseInfo"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/baseInfo"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/baseInfo"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/baseInfo"
                    }
                ]
            },
            {
                "loc": "/zh/console/cloud-console",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloud-console"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloud-console"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloud-console"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloud-console"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/cloud-console",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloud-console"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloud-console"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloud-console"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloud-console"
                    }
                ]
            },
            {
                "loc": "/en/console/cloud-console",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloud-console"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloud-console"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloud-console"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloud-console"
                    }
                ]
            },
            {
                "loc": "/zh/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    }
                ]
            },
            {
                "loc": "/en/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template1-modules/dialog/addRemarkDialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/cloudConsole-template/template1-modules/server-table",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template1-modules/server-table"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/cloudConsole-template/template1-modules/server-table",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template1-modules/server-table"
                    }
                ]
            },
            {
                "loc": "/en/console/cloudConsole-template/template1-modules/server-table",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template1-modules/server-table"
                    }
                ]
            },
            {
                "loc": "/zh/console/cloudConsole-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/cloudConsole-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/cloudConsole-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/cloudConsole-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/cloudConsole-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/cloudConsole-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/cloudConsole-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/cloudConsole-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/cloudConsole-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/cloudConsole-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    }
                ]
            },
            {
                "loc": "/en/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/dialog/addRemarkDialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedcloudServer-template/template1-modules/server-table",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/server-table"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedcloudServer-template/template1-modules/server-table",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/server-table"
                    }
                ]
            },
            {
                "loc": "/en/console/dedcloudServer-template/template1-modules/server-table",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template1-modules/server-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template1-modules/server-table"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedcloudServer-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedcloudServer-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/dedcloudServer-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedcloudServer-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedcloudServer-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/dedcloudServer-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedcloudServer",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedcloudServer",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer"
                    }
                ]
            },
            {
                "loc": "/en/console/dedcloudServer",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedcloudServer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedcloudServer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedcloudServer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedcloudServer"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/addIpUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m1"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m2"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m3"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m4"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m5"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m6"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m7"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m8"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1-modules/server-admin-index-modules/m9"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/dedserver-admin",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/dedserver-admin",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin"
                    }
                ]
            },
            {
                "loc": "/en/console/dedserver-admin",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/dedserver-admin"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/dedserver-admin"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/dedserver-admin"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/dedserver-admin"
                    }
                ]
            },
            {
                "loc": "/zh/console/enterprise-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/enterprise-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/enterprise-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/enterprise-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/enterprise-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/enterprise-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/enterprise-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/enterprise-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/enterprise-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/enterprise-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/enterprise-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/enterprise-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/enterprise-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/enterprise-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/enterprise-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/enterprise-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/enterprise-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/enterprise-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/enterprise-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/enterprise-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/enterprise-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/enterprise-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/enterprise-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/enterprise-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/enterprise-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/enterprise-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/enterprise-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/enterprise-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/enterprise-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/enterprise-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/enterprise",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/enterprise"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/enterprise"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/enterprise"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/enterprise"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/enterprise",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/enterprise"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/enterprise"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/enterprise"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/enterprise"
                    }
                ]
            },
            {
                "loc": "/en/console/enterprise",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/enterprise"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/enterprise"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/enterprise"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/enterprise"
                    }
                ]
            },
            {
                "loc": "/zh/console",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console"
                    }
                ]
            },
            {
                "loc": "/en/console",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console"
                    }
                ]
            },
            {
                "loc": "/zh/console/money-template/template1-modules/table",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money-template/template1-modules/table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money-template/template1-modules/table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money-template/template1-modules/table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money-template/template1-modules/table"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/money-template/template1-modules/table",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money-template/template1-modules/table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money-template/template1-modules/table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money-template/template1-modules/table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money-template/template1-modules/table"
                    }
                ]
            },
            {
                "loc": "/en/console/money-template/template1-modules/table",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money-template/template1-modules/table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money-template/template1-modules/table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money-template/template1-modules/table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money-template/template1-modules/table"
                    }
                ]
            },
            {
                "loc": "/zh/console/money-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/money-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/money-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/money-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/money-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/money-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/money",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/money",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money"
                    }
                ]
            },
            {
                "loc": "/en/console/money",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/money"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/money"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/money"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/money"
                    }
                ]
            },
            {
                "loc": "/zh/console/order-template/template1-modules/order-table",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order-template/template1-modules/order-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order-template/template1-modules/order-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order-template/template1-modules/order-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order-template/template1-modules/order-table"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/order-template/template1-modules/order-table",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order-template/template1-modules/order-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order-template/template1-modules/order-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order-template/template1-modules/order-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order-template/template1-modules/order-table"
                    }
                ]
            },
            {
                "loc": "/en/console/order-template/template1-modules/order-table",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order-template/template1-modules/order-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order-template/template1-modules/order-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order-template/template1-modules/order-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order-template/template1-modules/order-table"
                    }
                ]
            },
            {
                "loc": "/zh/console/order-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/order-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/order-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/order-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/order-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/order-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/order",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/order",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order"
                    }
                ]
            },
            {
                "loc": "/en/console/order",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/order"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/order"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/order"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/order"
                    }
                ]
            },
            {
                "loc": "/zh/console/orderDetail-template/template1-modules/order-detial",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1-modules/order-detial"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1-modules/order-detial"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1-modules/order-detial"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1-modules/order-detial"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/orderDetail-template/template1-modules/order-detial",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1-modules/order-detial"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1-modules/order-detial"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1-modules/order-detial"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1-modules/order-detial"
                    }
                ]
            },
            {
                "loc": "/en/console/orderDetail-template/template1-modules/order-detial",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1-modules/order-detial"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1-modules/order-detial"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1-modules/order-detial"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1-modules/order-detial"
                    }
                ]
            },
            {
                "loc": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-bottom",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/orderDetail-template/template1-modules/templete1-modules/order-bottom",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    }
                ]
            },
            {
                "loc": "/en/console/orderDetail-template/template1-modules/templete1-modules/order-bottom",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-bottom"
                    }
                ]
            },
            {
                "loc": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-top",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/orderDetail-template/template1-modules/templete1-modules/order-top",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    }
                ]
            },
            {
                "loc": "/en/console/orderDetail-template/template1-modules/templete1-modules/order-top",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1-modules/templete1-modules/order-top"
                    }
                ]
            },
            {
                "loc": "/zh/console/orderDetail-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/orderDetail-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/orderDetail-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/orderDetail-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/orderDetail-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/orderDetail-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/orderDetail",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/orderDetail",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail"
                    }
                ]
            },
            {
                "loc": "/en/console/orderDetail",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/orderDetail"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/orderDetail"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/orderDetail"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/orderDetail"
                    }
                ]
            },
            {
                "loc": "/zh/console/payment-template/template1-modules/livePay",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template1-modules/livePay"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template1-modules/livePay"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template1-modules/livePay"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template1-modules/livePay"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/payment-template/template1-modules/livePay",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template1-modules/livePay"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template1-modules/livePay"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template1-modules/livePay"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template1-modules/livePay"
                    }
                ]
            },
            {
                "loc": "/en/console/payment-template/template1-modules/livePay",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template1-modules/livePay"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template1-modules/livePay"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template1-modules/livePay"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template1-modules/livePay"
                    }
                ]
            },
            {
                "loc": "/zh/console/payment-template/template1-modules/livePayHistory",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template1-modules/livePayHistory"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template1-modules/livePayHistory"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template1-modules/livePayHistory"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template1-modules/livePayHistory"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/payment-template/template1-modules/livePayHistory",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template1-modules/livePayHistory"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template1-modules/livePayHistory"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template1-modules/livePayHistory"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template1-modules/livePayHistory"
                    }
                ]
            },
            {
                "loc": "/en/console/payment-template/template1-modules/livePayHistory",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template1-modules/livePayHistory"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template1-modules/livePayHistory"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template1-modules/livePayHistory"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template1-modules/livePayHistory"
                    }
                ]
            },
            {
                "loc": "/zh/console/payment-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/payment-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/payment-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/payment-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/payment-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/payment-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/payment",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/payment",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment"
                    }
                ]
            },
            {
                "loc": "/en/console/payment",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/payment"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/payment"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/payment"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/payment"
                    }
                ]
            },
            {
                "loc": "/zh/console/personal-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/personal-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/personal-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/personal-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/personal-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/personal-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/personal-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/personal-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/personal-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/personal-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/personal-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/personal-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/personal-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/personal-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/personal-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/personal-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/personal-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/personal-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/personal-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/personal-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/personal-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/personal-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/personal-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/personal-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/personal-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/personal-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/personal-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/personal-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/personal-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/personal-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/personal",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/personal"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/personal"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/personal"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/personal"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/personal",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/personal"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/personal"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/personal"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/personal"
                    }
                ]
            },
            {
                "loc": "/en/console/personal",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/personal"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/personal"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/personal"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/personal"
                    }
                ]
            },
            {
                "loc": "/zh/console/safesetting-template/template1-modules/module/message-box",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template1-modules/module/message-box"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template1-modules/module/message-box"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template1-modules/module/message-box"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template1-modules/module/message-box"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/safesetting-template/template1-modules/module/message-box",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template1-modules/module/message-box"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template1-modules/module/message-box"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template1-modules/module/message-box"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template1-modules/module/message-box"
                    }
                ]
            },
            {
                "loc": "/en/console/safesetting-template/template1-modules/module/message-box",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template1-modules/module/message-box"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template1-modules/module/message-box"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template1-modules/module/message-box"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template1-modules/module/message-box"
                    }
                ]
            },
            {
                "loc": "/zh/console/safesetting-template/template1-modules/safe",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template1-modules/safe"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template1-modules/safe"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template1-modules/safe"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template1-modules/safe"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/safesetting-template/template1-modules/safe",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template1-modules/safe"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template1-modules/safe"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template1-modules/safe"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template1-modules/safe"
                    }
                ]
            },
            {
                "loc": "/en/console/safesetting-template/template1-modules/safe",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template1-modules/safe"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template1-modules/safe"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template1-modules/safe"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template1-modules/safe"
                    }
                ]
            },
            {
                "loc": "/zh/console/safesetting-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/safesetting-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/safesetting-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/safesetting-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/safesetting-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/safesetting-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/safesetting",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/safesetting",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting"
                    }
                ]
            },
            {
                "loc": "/en/console/safesetting",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/safesetting"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/safesetting"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/safesetting"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/safesetting"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/Bandwidth-chart"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart2"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/line-chart3"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/NetworkConfiguration-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/charts/spherical-chart"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/addPort"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/reinstall-server"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/renewal-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/resetPws"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/transferDialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/BandwidthUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/ConfigUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DefenseUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog-modules/DiskUpgradePanel"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/dialog-modules/updateCof-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m1"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m2"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m3",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m3",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m3",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m3"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m4",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m4",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m4",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m4"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m5",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m5",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m5",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m5"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m6",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m6",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m6",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m6"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m7",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m7",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m7",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m7"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m8",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m8",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m8",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m8"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m9",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m9",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m9",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1-modules/server-admin-index-modules/m9"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/server-admin",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/server-admin",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin"
                    }
                ]
            },
            {
                "loc": "/en/console/server-admin",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/server-admin"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/server-admin"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/server-admin"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/server-admin"
                    }
                ]
            },
            {
                "loc": "/zh/console/service-template/template1-modules/module/msg-dialog",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1-modules/module/msg-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1-modules/module/msg-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1-modules/module/msg-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1-modules/module/msg-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/service-template/template1-modules/module/msg-dialog",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1-modules/module/msg-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1-modules/module/msg-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1-modules/module/msg-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1-modules/module/msg-dialog"
                    }
                ]
            },
            {
                "loc": "/en/console/service-template/template1-modules/module/msg-dialog",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1-modules/module/msg-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1-modules/module/msg-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1-modules/module/msg-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1-modules/module/msg-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/service-template/template1-modules/module/Workorder",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1-modules/module/Workorder"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1-modules/module/Workorder"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1-modules/module/Workorder"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1-modules/module/Workorder"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/service-template/template1-modules/module/Workorder",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1-modules/module/Workorder"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1-modules/module/Workorder"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1-modules/module/Workorder"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1-modules/module/Workorder"
                    }
                ]
            },
            {
                "loc": "/en/console/service-template/template1-modules/module/Workorder",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1-modules/module/Workorder"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1-modules/module/Workorder"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1-modules/module/Workorder"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1-modules/module/Workorder"
                    }
                ]
            },
            {
                "loc": "/zh/console/service-template/template1-modules/service-list-table",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1-modules/service-list-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1-modules/service-list-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1-modules/service-list-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1-modules/service-list-table"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/service-template/template1-modules/service-list-table",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1-modules/service-list-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1-modules/service-list-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1-modules/service-list-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1-modules/service-list-table"
                    }
                ]
            },
            {
                "loc": "/en/console/service-template/template1-modules/service-list-table",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1-modules/service-list-table"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1-modules/service-list-table"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1-modules/service-list-table"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1-modules/service-list-table"
                    }
                ]
            },
            {
                "loc": "/zh/console/service-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/service-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/service-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/service-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/service-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/service-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/service",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/service",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service"
                    }
                ]
            },
            {
                "loc": "/en/console/service",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/service"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/service"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/service"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/service"
                    }
                ]
            },
            {
                "loc": "/zh/console/supportService-template/template1-modules/transferList",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/supportService-template/template1-modules/transferList"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/supportService-template/template1-modules/transferList"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/supportService-template/template1-modules/transferList"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/supportService-template/template1-modules/transferList"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/supportService-template/template1-modules/transferList",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/supportService-template/template1-modules/transferList"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/supportService-template/template1-modules/transferList"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/supportService-template/template1-modules/transferList"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/supportService-template/template1-modules/transferList"
                    }
                ]
            },
            {
                "loc": "/en/console/supportService-template/template1-modules/transferList",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/supportService-template/template1-modules/transferList"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/supportService-template/template1-modules/transferList"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/supportService-template/template1-modules/transferList"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/supportService-template/template1-modules/transferList"
                    }
                ]
            },
            {
                "loc": "/zh/console/supportService-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/supportService-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/supportService-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/supportService-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/supportService-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/supportService-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/supportService-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/supportService-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/supportService-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/supportService-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/supportService-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/supportService-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/supportService-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/supportService-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/supportService-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/supportService-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/supportService-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/supportService-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/supportService-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/supportService-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/supportService-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/supportService-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/supportService-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/supportService-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/supportService-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/supportService-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/supportService-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/supportService-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/supportService-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/supportService-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/template/template1-modules/iHeader",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/iHeader"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/iHeader"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/iHeader"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/iHeader"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/template/template1-modules/iHeader",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/iHeader"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/iHeader"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/iHeader"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/iHeader"
                    }
                ]
            },
            {
                "loc": "/en/console/template/template1-modules/iHeader",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/iHeader"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/iHeader"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/iHeader"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/iHeader"
                    }
                ]
            },
            {
                "loc": "/zh/console/template/template1-modules/iMain",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/iMain"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/iMain"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/iMain"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/iMain"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/template/template1-modules/iMain",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/iMain"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/iMain"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/iMain"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/iMain"
                    }
                ]
            },
            {
                "loc": "/en/console/template/template1-modules/iMain",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/iMain"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/iMain"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/iMain"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/iMain"
                    }
                ]
            },
            {
                "loc": "/zh/console/template/template1-modules/main/mainB",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/main/mainB"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/main/mainB"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/main/mainB"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/main/mainB"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/template/template1-modules/main/mainB",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/main/mainB"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/main/mainB"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/main/mainB"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/main/mainB"
                    }
                ]
            },
            {
                "loc": "/en/console/template/template1-modules/main/mainB",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/main/mainB"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/main/mainB"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/main/mainB"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/main/mainB"
                    }
                ]
            },
            {
                "loc": "/zh/console/template/template1-modules/main/mainM",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/main/mainM"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/main/mainM"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/main/mainM"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/main/mainM"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/template/template1-modules/main/mainM",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/main/mainM"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/main/mainM"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/main/mainM"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/main/mainM"
                    }
                ]
            },
            {
                "loc": "/en/console/template/template1-modules/main/mainM",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/main/mainM"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/main/mainM"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/main/mainM"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/main/mainM"
                    }
                ]
            },
            {
                "loc": "/zh/console/template/template1-modules/main/maintop",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/main/maintop"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/main/maintop"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/main/maintop"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/main/maintop"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/template/template1-modules/main/maintop",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/main/maintop"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/main/maintop"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/main/maintop"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/main/maintop"
                    }
                ]
            },
            {
                "loc": "/en/console/template/template1-modules/main/maintop",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1-modules/main/maintop"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1-modules/main/maintop"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1-modules/main/maintop"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1-modules/main/maintop"
                    }
                ]
            },
            {
                "loc": "/zh/console/template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/transferPlus",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/transferPlus"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/transferPlus"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/transferPlus"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/transferPlus"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/transferPlus",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/transferPlus"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/transferPlus"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/transferPlus"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/transferPlus"
                    }
                ]
            },
            {
                "loc": "/en/console/transferPlus",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/transferPlus"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/transferPlus"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/transferPlus"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/transferPlus"
                    }
                ]
            },
            {
                "loc": "/zh/console/verified-template/template1-modules/auth-dialog",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/auth-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/auth-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/auth-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/auth-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/verified-template/template1-modules/auth-dialog",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/auth-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/auth-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/auth-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/auth-dialog"
                    }
                ]
            },
            {
                "loc": "/en/console/verified-template/template1-modules/auth-dialog",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/auth-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/auth-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/auth-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/auth-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/console/verified-template/template1-modules/auth",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/auth"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/auth"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/auth"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/auth"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/verified-template/template1-modules/auth",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/auth"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/auth"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/auth"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/auth"
                    }
                ]
            },
            {
                "loc": "/en/console/verified-template/template1-modules/auth",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/auth"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/auth"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/auth"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/auth"
                    }
                ]
            },
            {
                "loc": "/zh/console/verified-template/template1-modules/enterprise",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/enterprise"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/enterprise"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/enterprise"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/enterprise"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/verified-template/template1-modules/enterprise",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/enterprise"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/enterprise"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/enterprise"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/enterprise"
                    }
                ]
            },
            {
                "loc": "/en/console/verified-template/template1-modules/enterprise",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/enterprise"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/enterprise"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/enterprise"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/enterprise"
                    }
                ]
            },
            {
                "loc": "/zh/console/verified-template/template1-modules/personal",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/personal"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/personal"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/personal"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/personal"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/verified-template/template1-modules/personal",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/personal"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/personal"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/personal"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/personal"
                    }
                ]
            },
            {
                "loc": "/en/console/verified-template/template1-modules/personal",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1-modules/personal"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1-modules/personal"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1-modules/personal"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1-modules/personal"
                    }
                ]
            },
            {
                "loc": "/zh/console/verified-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/verified-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/console/verified-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/console/verified-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/verified-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/console/verified-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/console/verified",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified"
                    }
                ]
            },
            {
                "loc": "/zh-TW/console/verified",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified"
                    }
                ]
            },
            {
                "loc": "/en/console/verified",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/console/verified"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/console/verified"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/console/verified"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/console/verified"
                    }
                ]
            },
            {
                "loc": "/zh/forget-login",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login"
                    }
                ]
            },
            {
                "loc": "/zh-TW/forget-login",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login"
                    }
                ]
            },
            {
                "loc": "/en/forget-login",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login"
                    }
                ]
            },
            {
                "loc": "/zh/forget-login/template/template1-module/left-brand",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/left-brand"
                    }
                ]
            },
            {
                "loc": "/zh-TW/forget-login/template/template1-module/left-brand",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/left-brand"
                    }
                ]
            },
            {
                "loc": "/en/forget-login/template/template1-module/left-brand",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/left-brand"
                    }
                ]
            },
            {
                "loc": "/zh/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    }
                ]
            },
            {
                "loc": "/en/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/forget-login/template/template1-module/login-form-module/login-by-phone",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-phone"
                    }
                ]
            },
            {
                "loc": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-phone",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-phone"
                    }
                ]
            },
            {
                "loc": "/en/forget-login/template/template1-module/login-form-module/login-by-phone",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-phone"
                    }
                ]
            },
            {
                "loc": "/zh/forget-login/template/template1-module/login-form-module/login-by-pwd",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    }
                ]
            },
            {
                "loc": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-pwd",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    }
                ]
            },
            {
                "loc": "/en/forget-login/template/template1-module/login-form-module/login-by-pwd",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-pwd"
                    }
                ]
            },
            {
                "loc": "/zh/forget-login/template/template1-module/login-form-module/login-by-wx",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-wx"
                    }
                ]
            },
            {
                "loc": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-wx",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-wx"
                    }
                ]
            },
            {
                "loc": "/en/forget-login/template/template1-module/login-form-module/login-by-wx",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form-module/login-by-wx"
                    }
                ]
            },
            {
                "loc": "/zh/forget-login/template/template1-module/login-form",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form"
                    }
                ]
            },
            {
                "loc": "/zh-TW/forget-login/template/template1-module/login-form",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form"
                    }
                ]
            },
            {
                "loc": "/en/forget-login/template/template1-module/login-form",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1-module/login-form"
                    }
                ]
            },
            {
                "loc": "/zh/forget-login/template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/forget-login/template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/forget-login/template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/forget-login/template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/forget-login/template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/forget-login/template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/forget-login/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/forget-login/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/forget-login/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/forget-login/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh"
                    }
                ]
            },
            {
                "loc": "/zh-TW",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh"
                    }
                ]
            },
            {
                "loc": "/en",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh"
                    }
                ]
            },
            {
                "loc": "/zh//template/template1-module/banner",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template1-module/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template1-module/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template1-module/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template1-module/banner"
                    }
                ]
            },
            {
                "loc": "/zh-TW//template/template1-module/banner",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template1-module/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template1-module/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template1-module/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template1-module/banner"
                    }
                ]
            },
            {
                "loc": "/en//template/template1-module/banner",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template1-module/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template1-module/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template1-module/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template1-module/banner"
                    }
                ]
            },
            {
                "loc": "/zh//template/template1-module/content",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template1-module/content"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template1-module/content"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template1-module/content"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template1-module/content"
                    }
                ]
            },
            {
                "loc": "/zh-TW//template/template1-module/content",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template1-module/content"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template1-module/content"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template1-module/content"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template1-module/content"
                    }
                ]
            },
            {
                "loc": "/en//template/template1-module/content",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template1-module/content"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template1-module/content"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template1-module/content"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template1-module/content"
                    }
                ]
            },
            {
                "loc": "/zh//template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW//template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template1"
                    }
                ]
            },
            {
                "loc": "/en//template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template1"
                    }
                ]
            },
            {
                "loc": "/zh//template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW//template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template2"
                    }
                ]
            },
            {
                "loc": "/en//template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh//template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW//template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en//template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh//template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/login",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login"
                    }
                ]
            },
            {
                "loc": "/zh-TW/login",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login"
                    }
                ]
            },
            {
                "loc": "/en/login",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login"
                    }
                ]
            },
            {
                "loc": "/zh/login/template/template1-module/left-brand",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/left-brand"
                    }
                ]
            },
            {
                "loc": "/zh-TW/login/template/template1-module/left-brand",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/left-brand"
                    }
                ]
            },
            {
                "loc": "/en/login/template/template1-module/left-brand",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/left-brand"
                    }
                ]
            },
            {
                "loc": "/zh/login/template/template1-module/login-form-module/get-pnone-code-dialog",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/login/template/template1-module/login-form-module/get-pnone-code-dialog",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    }
                ]
            },
            {
                "loc": "/en/login/template/template1-module/login-form-module/get-pnone-code-dialog",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/get-pnone-code-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/login/template/template1-module/login-form-module/login-by-phone",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-phone"
                    }
                ]
            },
            {
                "loc": "/zh-TW/login/template/template1-module/login-form-module/login-by-phone",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-phone"
                    }
                ]
            },
            {
                "loc": "/en/login/template/template1-module/login-form-module/login-by-phone",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/login-by-phone"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-phone"
                    }
                ]
            },
            {
                "loc": "/zh/login/template/template1-module/login-form-module/login-by-pwd",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-pwd"
                    }
                ]
            },
            {
                "loc": "/zh-TW/login/template/template1-module/login-form-module/login-by-pwd",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-pwd"
                    }
                ]
            },
            {
                "loc": "/en/login/template/template1-module/login-form-module/login-by-pwd",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/login-by-pwd"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-pwd"
                    }
                ]
            },
            {
                "loc": "/zh/login/template/template1-module/login-form-module/login-by-wx",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-wx"
                    }
                ]
            },
            {
                "loc": "/zh-TW/login/template/template1-module/login-form-module/login-by-wx",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-wx"
                    }
                ]
            },
            {
                "loc": "/en/login/template/template1-module/login-form-module/login-by-wx",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form-module/login-by-wx"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form-module/login-by-wx"
                    }
                ]
            },
            {
                "loc": "/zh/login/template/template1-module/login-form",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form"
                    }
                ]
            },
            {
                "loc": "/zh-TW/login/template/template1-module/login-form",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form"
                    }
                ]
            },
            {
                "loc": "/en/login/template/template1-module/login-form",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1-module/login-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1-module/login-form"
                    }
                ]
            },
            {
                "loc": "/zh/login/template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/login/template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/login/template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/login/template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/login/template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/login/template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/login/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/login/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/login/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/login/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/newsDetail",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/newsDetail"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/newsDetail"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/newsDetail"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/newsDetail"
                    }
                ]
            },
            {
                "loc": "/zh-TW/newsDetail",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/newsDetail"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/newsDetail"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/newsDetail"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/newsDetail"
                    }
                ]
            },
            {
                "loc": "/en/newsDetail",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/newsDetail"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/newsDetail"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/newsDetail"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/newsDetail"
                    }
                ]
            },
            {
                "loc": "/zh/newsDetail/template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/newsDetail/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/newsDetail/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/newsDetail/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/newsDetail/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/newsDetail/template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/newsDetail/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/newsDetail/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/newsDetail/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/newsDetail/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/newsDetail/template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/newsDetail/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/newsDetail/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/newsDetail/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/newsDetail/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/newsDetail/template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/newsDetail/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/newsDetail/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/newsDetail/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/newsDetail/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/newsDetail/template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/newsDetail/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/newsDetail/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/newsDetail/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/newsDetail/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/newsDetail/template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/newsDetail/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/newsDetail/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/newsDetail/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/newsDetail/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships/agent-template/template1-modules/MyContent",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent-template/template1-modules/MyContent"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships/agent-template/template1-modules/MyContent",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent-template/template1-modules/MyContent"
                    }
                ]
            },
            {
                "loc": "/en/partnerships/agent-template/template1-modules/MyContent",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent-template/template1-modules/MyContent"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships/agent-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships/agent-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/partnerships/agent-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships/agent-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships/agent-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/partnerships/agent-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships/agent",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships/agent",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent"
                    }
                ]
            },
            {
                "loc": "/en/partnerships/agent",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/agent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/agent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/agent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/agent"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships/cps-template/template1-modules/MyContent",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps-template/template1-modules/MyContent"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships/cps-template/template1-modules/MyContent",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps-template/template1-modules/MyContent"
                    }
                ]
            },
            {
                "loc": "/en/partnerships/cps-template/template1-modules/MyContent",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps-template/template1-modules/MyContent"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships/cps-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships/cps-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/partnerships/cps-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships/cps-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships/cps-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/partnerships/cps-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships/cps",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships/cps",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps"
                    }
                ]
            },
            {
                "loc": "/en/partnerships/cps",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/cps"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/cps"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/cps"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/cps"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships"
                    }
                ]
            },
            {
                "loc": "/en/partnerships",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships/template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships/template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/partnerships/template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/partnerships/template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/partnerships/template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/partnerships/template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/partnerships/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/partnerships/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/partnerships/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/partnerships/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud_server-template/template1-modules/banner",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud_server-template/template1-modules/banner",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud_server-template/template1-modules/banner",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud_server-template/template1-modules/cloud-introduce",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template1-modules/cloud-introduce"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud_server-template/template1-modules/cloud-introduce",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template1-modules/cloud-introduce"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud_server-template/template1-modules/cloud-introduce",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template1-modules/cloud-introduce"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud_server-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud_server-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud_server-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud_server-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud_server-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud_server-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud_server-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud_server-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud_server-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud_server-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server-buy-template/template1-modules/banner",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server-buy-template/template1-modules/banner",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server-buy-template/template1-modules/banner",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server-buy-template/template1-modules/config",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server-buy-template/template1-modules/config",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server-buy-template/template1-modules/config",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server-buy-template/template1-modules/config2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/config2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/config2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server-buy-template/template1-modules/config2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/config2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/config2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config2"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server-buy-template/template1-modules/config2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/config2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/config2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/config2"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server-buy-template/template1-modules/genarate-pwd",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server-buy-template/template1-modules/genarate-pwd",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server-buy-template/template1-modules/genarate-pwd",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/genarate-pwd"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server-buy-template/template1-modules/region",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/region"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server-buy-template/template1-modules/region",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/region"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server-buy-template/template1-modules/region",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/region"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server-buy-template/template1-modules/server-footer",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/server-footer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/server-footer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/server-footer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/server-footer"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server-buy-template/template1-modules/server-footer",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/server-footer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/server-footer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/server-footer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/server-footer"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server-buy-template/template1-modules/server-footer",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/server-footer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/server-footer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/server-footer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/server-footer"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server-buy-template/template1-modules/system",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/system"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server-buy-template/template1-modules/system",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/system"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server-buy-template/template1-modules/system",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1-modules/system"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server-buy-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server-buy-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server-buy-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server-buy-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server-buy-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server-buy-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server-buy",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server-buy",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server-buy",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server-buy"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server-buy"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server-buy"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server-buy"
                    }
                ]
            },
            {
                "loc": "/zh/products/cloud-server",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/cloud-server",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server"
                    }
                ]
            },
            {
                "loc": "/en/products/cloud-server",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/cloud-server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/cloud-server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/cloud-server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/cloud-server"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/banner",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/banner",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer-buy-template/template1-modules/banner",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/config",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/config",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer-buy-template/template1-modules/config",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/config"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/footer",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/footer",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer-buy-template/template1-modules/footer",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/footer"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/region",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/region",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer-buy-template/template1-modules/region",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/region"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/system",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/system",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer-buy-template/template1-modules/system",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1-modules/system"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer-buy-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer-buy-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer-buy-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer-buy-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer-buy-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer-buy-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer-buy",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer-buy",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer-buy",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer-buy"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer-buy"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer-buy"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer-buy"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer/template1-modules/banner",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer/template1-modules/banner",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer/template1-modules/banner",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer/template1-modules/cloud-introduce",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer/template1-modules/cloud-introduce",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer/template1-modules/cloud-introduce",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template1-modules/cloud-introduce"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template1"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template1"
                    }
                ]
            },
            {
                "loc": "/zh/products/dedicatedCloudServer/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/dedicatedCloudServer/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template2"
                    }
                ]
            },
            {
                "loc": "/en/products/dedicatedCloudServer/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/dedicatedCloudServer/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/dedicatedCloudServer/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/dedicatedCloudServer/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/dedicatedCloudServer/template2"
                    }
                ]
            },
            {
                "loc": "/zh/products",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products"
                    }
                ]
            },
            {
                "loc": "/en/products",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products"
                    }
                ]
            },
            {
                "loc": "/zh/products/template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/products/template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/products/template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/products/template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/products/template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/products/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/products/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/products/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/products/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/regist",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist"
                    }
                ]
            },
            {
                "loc": "/zh-TW/regist",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist"
                    }
                ]
            },
            {
                "loc": "/en/regist",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist"
                    }
                ]
            },
            {
                "loc": "/zh/regist/template/template1-module/left-brand",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/left-brand"
                    }
                ]
            },
            {
                "loc": "/zh-TW/regist/template/template1-module/left-brand",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/left-brand"
                    }
                ]
            },
            {
                "loc": "/en/regist/template/template1-module/left-brand",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/left-brand"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/left-brand"
                    }
                ]
            },
            {
                "loc": "/zh/regist/template/template1-module/login-form-module/get-pnone-code-dialog",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    }
                ]
            },
            {
                "loc": "/zh-TW/regist/template/template1-module/login-form-module/get-pnone-code-dialog",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    }
                ]
            },
            {
                "loc": "/en/regist/template/template1-module/login-form-module/get-pnone-code-dialog",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/login-form-module/get-pnone-code-dialog"
                    }
                ]
            },
            {
                "loc": "/zh/regist/template/template1-module/login-form-module/regist-form",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/login-form-module/regist-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/login-form-module/regist-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/login-form-module/regist-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/login-form-module/regist-form"
                    }
                ]
            },
            {
                "loc": "/zh-TW/regist/template/template1-module/login-form-module/regist-form",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/login-form-module/regist-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/login-form-module/regist-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/login-form-module/regist-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/login-form-module/regist-form"
                    }
                ]
            },
            {
                "loc": "/en/regist/template/template1-module/login-form-module/regist-form",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/login-form-module/regist-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/login-form-module/regist-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/login-form-module/regist-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/login-form-module/regist-form"
                    }
                ]
            },
            {
                "loc": "/zh/regist/template/template1-module/regist-form",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/regist-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/regist-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/regist-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/regist-form"
                    }
                ]
            },
            {
                "loc": "/zh-TW/regist/template/template1-module/regist-form",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/regist-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/regist-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/regist-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/regist-form"
                    }
                ]
            },
            {
                "loc": "/en/regist/template/template1-module/regist-form",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1-module/regist-form"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1-module/regist-form"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1-module/regist-form"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1-module/regist-form"
                    }
                ]
            },
            {
                "loc": "/zh/regist/template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/regist/template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/regist/template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/regist/template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/regist/template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/regist/template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/regist/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/regist/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/regist/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/regist/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/server",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/server"
                    }
                ]
            },
            {
                "loc": "/zh-TW/server",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/server"
                    }
                ]
            },
            {
                "loc": "/en/server",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/server"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/server"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/server"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/server"
                    }
                ]
            },
            {
                "loc": "/zh/server/template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/server/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/server/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/server/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/server/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/server/template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/server/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/server/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/server/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/server/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/server/template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/server/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/server/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/server/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/server/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/server/template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/server/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/server/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/server/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/server/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/server/template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/server/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/server/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/server/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/server/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/server/template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/server/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/server/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/server/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/server/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/services/announcements-template/template1-modules/banner",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/announcements-template/template1-modules/banner",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/en/services/announcements-template/template1-modules/banner",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules/banner"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules/banner"
                    }
                ]
            },
            {
                "loc": "/zh/services/announcements-template/template1-modules",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/announcements-template/template1-modules",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules"
                    }
                ]
            },
            {
                "loc": "/en/services/announcements-template/template1-modules",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules"
                    }
                ]
            },
            {
                "loc": "/zh/services/announcements-template/template1-modules/list",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules/list"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules/list"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules/list"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules/list"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/announcements-template/template1-modules/list",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules/list"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules/list"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules/list"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules/list"
                    }
                ]
            },
            {
                "loc": "/en/services/announcements-template/template1-modules/list",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules/list"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules/list"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules/list"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules/list"
                    }
                ]
            },
            {
                "loc": "/zh/services/announcements-template/template1-modules/my-container",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/announcements-template/template1-modules/my-container",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/en/services/announcements-template/template1-modules/my-container",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh/services/announcements-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/announcements-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/services/announcements-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/services/announcements-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/announcements-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/services/announcements-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/services/announcements",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/announcements",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements"
                    }
                ]
            },
            {
                "loc": "/en/services/announcements",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/announcements"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/announcements"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/announcements"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/announcements"
                    }
                ]
            },
            {
                "loc": "/zh/services",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services"
                    }
                ]
            },
            {
                "loc": "/en/services",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services"
                    }
                ]
            },
            {
                "loc": "/zh/services/support-template/template1-modules/MyContent",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support-template/template1-modules/MyContent"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/support-template/template1-modules/MyContent",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support-template/template1-modules/MyContent"
                    }
                ]
            },
            {
                "loc": "/en/services/support-template/template1-modules/MyContent",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support-template/template1-modules/MyContent"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support-template/template1-modules/MyContent"
                    }
                ]
            },
            {
                "loc": "/zh/services/support-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/support-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/services/support-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/services/support-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/support-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/services/support-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/services/support",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/support",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support"
                    }
                ]
            },
            {
                "loc": "/en/services/support",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/support"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/support"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/support"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/support"
                    }
                ]
            },
            {
                "loc": "/zh/services/template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/services/template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/services/template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/services/template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/services/template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/services/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/services/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/services/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/services/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/ecommerce-template/template1-modules/my-container",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/ecommerce-template/template1-modules/my-container",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/en/solutions/ecommerce-template/template1-modules/my-container",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/ecommerce-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/ecommerce-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/solutions/ecommerce-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/ecommerce-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/ecommerce-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/solutions/ecommerce-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/ecommerce",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/ecommerce",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce"
                    }
                ]
            },
            {
                "loc": "/en/solutions/ecommerce",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/ecommerce"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/ecommerce"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/ecommerce"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/ecommerce"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/finance-template/template1-modules/my-container",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/finance-template/template1-modules/my-container",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/en/solutions/finance-template/template1-modules/my-container",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/finance-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/finance-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/solutions/finance-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/finance-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/finance-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/solutions/finance-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/finance",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/finance",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance"
                    }
                ]
            },
            {
                "loc": "/en/solutions/finance",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/finance"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/finance"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/finance"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/finance"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/gaming-template/template1-modules/my-container",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/gaming-template/template1-modules/my-container",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/en/solutions/gaming-template/template1-modules/my-container",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/gaming-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/gaming-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/solutions/gaming-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/gaming-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/gaming-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/solutions/gaming-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/gaming",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/gaming",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming"
                    }
                ]
            },
            {
                "loc": "/en/solutions/gaming",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/gaming"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/gaming"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/gaming"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/gaming"
                    }
                ]
            },
            {
                "loc": "/zh/solutions",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions"
                    }
                ]
            },
            {
                "loc": "/en/solutions",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/mobile-template/template1-modules/my-container",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/mobile-template/template1-modules/my-container",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/en/solutions/mobile-template/template1-modules/my-container",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/mobile-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/mobile-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/solutions/mobile-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/mobile-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/mobile-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/solutions/mobile-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/mobile",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/mobile",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile"
                    }
                ]
            },
            {
                "loc": "/en/solutions/mobile",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/mobile"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/mobile"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/mobile"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/mobile"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/solutions/template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/solutions/template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/web-template/template1-modules/my-container",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/web-template/template1-modules/my-container",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/en/solutions/web-template/template1-modules/my-container",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web-template/template1-modules/my-container"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web-template/template1-modules/my-container"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/web-template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/web-template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web-template/template1"
                    }
                ]
            },
            {
                "loc": "/en/solutions/web-template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web-template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web-template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web-template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web-template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/web-template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/web-template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web-template/template2"
                    }
                ]
            },
            {
                "loc": "/en/solutions/web-template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web-template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web-template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web-template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web-template/template2"
                    }
                ]
            },
            {
                "loc": "/zh/solutions/web",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web"
                    }
                ]
            },
            {
                "loc": "/zh-TW/solutions/web",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web"
                    }
                ]
            },
            {
                "loc": "/en/solutions/web",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/solutions/web"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/solutions/web"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/solutions/web"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/solutions/web"
                    }
                ]
            },
            {
                "loc": "/zh/wxloginbackup",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup"
                    }
                ]
            },
            {
                "loc": "/zh-TW/wxloginbackup",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup"
                    }
                ]
            },
            {
                "loc": "/en/wxloginbackup",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup"
                    }
                ]
            },
            {
                "loc": "/zh/wxloginbackup/template/template1-modules/wx-callback",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-callback"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1-modules/wx-callback"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1-modules/wx-callback"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-callback"
                    }
                ]
            },
            {
                "loc": "/zh-TW/wxloginbackup/template/template1-modules/wx-callback",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-callback"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1-modules/wx-callback"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1-modules/wx-callback"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-callback"
                    }
                ]
            },
            {
                "loc": "/en/wxloginbackup/template/template1-modules/wx-callback",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-callback"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1-modules/wx-callback"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1-modules/wx-callback"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-callback"
                    }
                ]
            },
            {
                "loc": "/zh/wxloginbackup/template/template1-modules/wx-login",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-login"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1-modules/wx-login"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1-modules/wx-login"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-login"
                    }
                ]
            },
            {
                "loc": "/zh-TW/wxloginbackup/template/template1-modules/wx-login",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-login"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1-modules/wx-login"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1-modules/wx-login"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-login"
                    }
                ]
            },
            {
                "loc": "/en/wxloginbackup/template/template1-modules/wx-login",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-login"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1-modules/wx-login"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1-modules/wx-login"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-login"
                    }
                ]
            },
            {
                "loc": "/zh/wxloginbackup/template/template1-modules/wx-register",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-register"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1-modules/wx-register"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1-modules/wx-register"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-register"
                    }
                ]
            },
            {
                "loc": "/zh-TW/wxloginbackup/template/template1-modules/wx-register",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-register"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1-modules/wx-register"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1-modules/wx-register"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-register"
                    }
                ]
            },
            {
                "loc": "/en/wxloginbackup/template/template1-modules/wx-register",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-register"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1-modules/wx-register"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1-modules/wx-register"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1-modules/wx-register"
                    }
                ]
            },
            {
                "loc": "/zh/wxloginbackup/template/template1",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh-TW/wxloginbackup/template/template1",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1"
                    }
                ]
            },
            {
                "loc": "/en/wxloginbackup/template/template1",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template1"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template1"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template1"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template1"
                    }
                ]
            },
            {
                "loc": "/zh/wxloginbackup/template/template2",
                "_sitemap": "zh-CN",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template2"
                    }
                ]
            },
            {
                "loc": "/zh-TW/wxloginbackup/template/template2",
                "_sitemap": "zh-TW",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template2"
                    }
                ]
            },
            {
                "loc": "/en/wxloginbackup/template/template2",
                "_sitemap": "en-US",
                "alternatives": [
                    {
                        "hreflang": "zh-CN",
                        "href": "/zh/wxloginbackup/template/template2"
                    },
                    {
                        "hreflang": "zh-TW",
                        "href": "/zh-TW/wxloginbackup/template/template2"
                    },
                    {
                        "hreflang": "en-US",
                        "href": "/en/wxloginbackup/template/template2"
                    },
                    {
                        "hreflang": "x-default",
                        "href": "/zh/wxloginbackup/template/template2"
                    }
                ]
            }
        ],
        "sourceType": "app"
    }
];

export { sources };
//# sourceMappingURL=global-sources.mjs.map
