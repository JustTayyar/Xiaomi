const data = [

    {
    id:1,
    title: "Mobile",
    categories: [
        {id:1, 
        name: "Phones",
        subcategories: [
            {id:1, name: "Xiaomi Series",
            subcategories: [
                {id:1, name: "Xiaomi 15",img: "xiaomi15.webp"},
                {id:2, name: "Xiaomi 15 Ultra",img: "xiaomi15Ultra.webp"},
                {id:3, name: "Xiaomi MIX Flip",img: "xiaomiMixFlip.webp"},
                {id:4, name: "Xiaomi 14T",img: "xiaomi14T.webp"},
                {id:5, name: "Xiaomi 14T Pro",img: "xiaomi14Tpro.webp"},
                {id:6, name: "Xiaomi Mix Fold 3",img: "xiaomiMixFold3.webp"},
                {id:7, name: "Xiaomi 14 Ultra",img: "xiaomi14Ultra.webp"},
                {id:8, name: "Xiaomi 14",img: "xiaomi14.webp"}, 
                {id:10, name: "Xiaomi 13T Pro",img: "xiaomi13Tpro.webp"},
                {id:11, name: "Xiaomi 13T",img: "xiaomi13T.webp"},
                {id:12, name: "Xiaomi 13 Ultra",img: "xiaomi13Ultra.webp"},
                {id:13, name: "Xiaomi 13 Lite",img: "xiaomi13Lite.webp"},
                {id:14, name: "Xiaomi 13",img: "xiaomi13.webp"},
                {id:15, name: "Xiaomi 13 Pro",img: "xiaomi13Pro.webp"},
                {id:16, name: "Xiaomi 12T Pro Daniel Arsham Edition",img: "xiaomi12TproDaniel.webp"},
                {id:17, name: "Xiaomi 12S Ultra",img: "xiaomi12Sultra.webp"},
                {id:18, name: "Xiaomi 12T Pro",img: "xiaomi12Tpro.webp"},
                {id:19, name: "Xiaomi 12T",img: "xiaomi12T.webp"},
                {id:20, name: "Xiaomi 12 Lite",img: "xiaomi12Lite.webp"},
                {id:21, name: "Xiaomi 12",img: "xiaomi12.webp"},
                {id:22, name: "Xiaomi 12 Pro",img: "xiaomi12Pro.webp"},
                {id:23, name: "Xiaomi 11T Pro",img: "xiaomi11Tpro.webp"},
                {id:24, name: "Xiaomi 11 T",img: "xiaomi11T.webp"},
                {id:25, name: "Xiaomi 11 Lite 5G NE",img: "xiaomi11Lite.webp"},
                {id:26, name: "Mi 11 Ultra",img: "mi11Ultra.webp"},
                {id:27, name: "Mi 11",img: "mi11.webp"},
                {id:28, name: "Xiaomi 12X",img: "xiaomi12X.webp"},
                {id:29, name: "Mi 11 Lite 5G",img: "mi11Lite5G.webp"},
                {id:30, name: "Mi 11 Lite",img: "mi11L.webp"},
                {id:31, name: "Mi 11i",img: "mi11i.webp"},

            ]
            },
            {id:2, name: "Redmi Series",
             subcategories: [
                {id:1, name: "Redmi 13X",img: "redmi13x.webp"},
                {id:2, name: "Redmi A5",img: "redmiA5.webp"},
                {id:3, name: "Redmi Note 14S",img: "redmiNote14S.webp"},
                {id:4, name: "Redmi Note 14",img: "redmiNote14.webp"},
                {id:5, name: "Redmi Note 14 5G",img: "redmiNote14_5g.webp"},
                {id:6, name: "Redmi Note 14 Pro",img: "redmiNote14Pro.webp"},
                {id:7, name: "Redmi Note 14 Pro 5G",img: "redmiNote14Pro5g.webp"},
                {id:8, name: "Redmi Note 14 Pro+ 5G",img: "redmiNote14Pro+5g.webp"},
                {id:9, name: "Redmi 14C",img: "redmi14C.webp"},
                {id:10, name: "Redmi 13C 5G",img: "redmi13C_5g.webp"},
                {id:11, name: "Redmi 13",img: "redmi13.webp"},
                {id:12, name: "Redmi A3x",img: "redmiA3x.webp"},
                {id:13, name: "Redmi A3",img: "redmiA3.webp"},
                {id:14, name: "Redmi Note 13 Pro 5G",img: "redmiNote13Pro_5g.webp"},
                {id:15, name: "Redmi Note 13 Pro",img: "redmiNote13Pro.webp"},
                {id:16, name: "Redmi Note 13 Pro+ 5G",img: "redmiNote13Pro+5g.webp"},
                {id:17, name: "Redmi Note 13 5G",img: "redmiNote13_5g.webp"},
                {id:18, name: "Redmi Note 13",img: "redmiNote13.webp"},
                {id:19, name: "Redmi 13C",img: "redmi13C.webp"},
                {id:20, name: "Redmi 12 5G",img: "redmi12_5g.webp"},
                {id:21, name: "Redmi 12",img: "redmi12.webp"},
                {id:22, name: "Redmi Note 12S",img: "redmiNote12S.webp"},
                {id:23, name: "Redmi Note 12 Pro",img: "redmiNote12Pro.webp"},
                {id:24, name: "Redmi A2+",img: "redmiA2+.webp"},
                {id:25, name: "Redmi A2",img: "redmiA2.webp"},
                {id:26, name: "Redmi Note 12 Pro+ 5G",img: "redmiNote12Pro+5g.webp"},
                {id:27, name: "Redmi Note 12 Pro 5G",img: "redmiNote12Pro5g.webp"},
                {id:28, name: "Redmi Note 12 5G",img: "redmiNote12_5g.webp"},
                {id:29, name: "Redmi Note 12",img: "redmiNote12.webp"},
                {id:30, name: "Redmi 12C",img: "redmi12c.webp"},
                {id:31, name: "Redmi 10 5G",img: "redmi10_5g.webp"},
                {id:32, name: "Redmi A1+",img: "redmiA1+.webp"},
                {id:33, name: "Redmi A1",img: "redmiA1.webp"},
                {id:34, name: "Redmi Note 11 Pro",img: "redmiNote11Pro.webp"},
                {id:35, name: "Redmi Note 11 Pro 5G",img: "redmiNote11Pro_5g.webp"},
                {id:36, name: "Redmi Note 11",img: "redmiNote11.webp"},
                {id:37, name: "Redmi 10 2022",img: "redmi10_2022.webp"},
                {id:38, name: "Redmi Note 11 Pro+ 5G",img: "redmiNote11Pro+5g.webp"},
                {id:39, name: "Redmi 10",img: "redmi10.webp"},
                {id:40, name: "Redmi Note 10 5G",img: "redmiNote10_5g.webp"},
                {id:41, name: "Redmi Note 10 Pro",img: "redmiNote10Pro.webp"},
                {id:42, name: "Redmi Note 10S",img: "redmiNote10S.webp"},
                {id:43, name: "Redmi Note 9T",img: "redmiNote9T.webp"},
                {id:44, name: "Redmi 10A",img: "redmi10A.webp"},
                {id:45, name: "Redmi 10C",img: "redmi10C.webp"},
                {id:46, name: "Redmi Note 11S",img: "redmiNote11S.webp"},
                {id:47, name: "Redmi Note 8 2021",img: "redmiNote8_2021.webp"},
                {id:48, name: "Redmi Note 10",img: "redmiNote10.webp"},
                {id:49, name: "Redmi 9T",img: "redmi9T.webp"},
                {id:50, name: "Redmi Note 11S 5G",img: "redmiNote11S_5g.webp"},

             ]
            },
            {id:3, name: "Poco Series",
              subcategories: [
                {id:1, name: "Poco F7",img: "pocoF7.webp"},
                {id:2, name: "Poco C71",img: "c71Poco.webp"},
                {id:3, name: "Poco M7 Pro 5G",img: "pocoM7Pro_5g.webp"},
                {id:4, name: "Poco F7 Pro",img: "pocoF7pro.webp"},
                {id:5, name: "Poco F7 Ultra",img: "pocoF7ultra.webp"},
                {id:6, name: "Poco X7 Pro",img: "pocoX7pro.webp"},
                {id:7, name: "Poco X7",img: "pocoX7.webp"},
                {id:8, name: "Poco C75",img: "pocoC75.webp"},
                {id:9, name: "Poco C61",img: "pocoC61.webp"},
                {id:10, name: "Poco M6",img: "pocoM6.webp"},
                {id:11, name: "Poco F6",img: "pocoF6.webp"},
                {id:12, name: "Poco F6 Pro",img: "pocoF6pro.webp"},
                {id:13, name: "Poco X6 Pro",img: "pocoX6pro.webp"},
                {id:14, name: "Poco X6",img: "pocoX6.webp"},
                {id:15, name: "Poco M6 Pro",img: "pocoM6pro.webp"},
                {id:16, name: "Poco C65",img: "pocoC65.webp"},
                {id:17, name: "Poco F5",img: "pocoF5.webp"},
                {id:18, name: "Poco F5 Pro",img: "pocoF5pro.webp"},
                {id:19, name: "Poco X5 Pro 5G",img: "pocoX5pro_5g.webp"},
                {id:20, name: "Poco X5 5G",img: "pocoX5_5g.webp"},
                {id:21, name: "Poco M5s",img: "pocoM5s.webp"},
             ]
            },
         ]
        },
        {id:2, name: "Tablets",
            subcategories: [
                {id:1, name: "Redmi Pad 2 4G",img: "redmipad2_4g.webp"},
                {id:2, name: "Redmi Pad 2",img: "redmiPad2.webp"},
                {id:3, name: "Xiaomi Pad 7",img: "xiaomiPad7.webp"},
                {id:4, name: "Xiaomi Pad 7 Pro",img: "xiaomiPad7Pro.webp"},
                {id:5, name: "Redmi Pad SE 8.7",img: "redmiPadSe8.7.webp"},
                {id:6, name: "Redmi Pad SE 8.7 4G",img: "redmiPadSe8.7_4g.webp"},
                {id:7, name: "Redmi Pad Pro 5G",img: "redmiPadPro_5g.webp"},
                {id:8, name: "Poco Pad",img: "pocoPad.webp"},
                {id:9, name: "Redmi Pad Pro",img: "redmiPadPro.webp"},
                {id:10, name: "Xiaomi Pad 6S Pro 12.4",img: "xiaomiPad6sPro.webp"},
                {id:11, name: "Redmi Pad SE",img: "redmiPAdSe.webp"},
                {id:12, name: "Xiaomi Pad 6",img: "xiaomiPad6.webp"},
                {id:13, name: "Redmi Pad",img: "redmiPad.webp"},
                {id:14, name: "Xiaomi Pad 5",img: "xiaomiPad5.webp"},
            ]
        },    
        {id:3, name: "Laptops",
            subcategories: [
                {id:1, name: "Xiaomi Book 14",img: "xiaomiBook14.webp"},
                {id:2, name: "RedmiBook 15",img: "redmiBook15.webp"},
                {id:3, name: "XiaomiBook S 12.4",img: "xiaomiBookS12.4.webp"},

            ]
        },
     ] 
    },
    {
    id:2,
    title: "Wearables",
    categories: [
        {id:1, name: "Smart Watches",subcategories: [
            {id:1, name: "Xiaomi Watch S4",img: "xiaomiWatchS4.webp"},
            {id:2, name: "Redmi Watch 5",img: "redmiWatch5.webp"},
            {id:3, name: "Redmi Watch 5 Lite",img: "redmiWatch5Lite.webp"},
            {id:4, name: "Redmi Watch 5 Active",img: "redmiWatch5Active.webp"},
            {id:5, name: "Xiaomi Watch 2",img: "xiaomiWatch2.webp"},
            {id:6, name: "Xiaomi Watch S3",img: "xiaomiWatchS3.webp"},
            {id:7, name: "Redmi Watch 4",img: "redmiWatch4.webp"},
            {id:8, name: "Xiaomi Watch 2 Pro",img: "xiaomiWatch2Pro.webp"},
            {id:9, name: "Xiaomi Smart Kids Watch",img: "xiaomiSmartKidsWatch.webp"},
            {id:10, name: "Redmi Watch 3 Active",img: "redmiWatch3Active.webp"},
            {id:11, name: "Redmi Watch 3",img: "redmiWatch3.webp"},
            {id:12, name: "Xiaomi Watch S1Pro",img: "xiaomiWatchS1Pro.webp"},
            {id:13, name: "Xiaomi Watch S1",img: "xiaomiWatchS1.webp"},
            {id:14, name: "Redmi Watch 2 Lite",img: "redmiWatch2Lite.webp"},
            {id:15, name: "Xiaomi Watch S1 Active",img: "xiaomiWatchS1Active.webp"},
            {id:16, name: "Mi Watch",img: "miWatch.webp"},
            {id:17, name: "Mi Watch Lite",img: "miWatchLite.webp"},
         ]
        },
        {id:2, name: "Smart Bands",
            subcategories: [
                {id:1, name: "Xiaomi Smart Band 10",img: "xiaomiSmartBand10.webp"},
                {id:2, name: "Xiaomi Smart Band 9 Active",img: "xiaomiSmartBand9Active.webp"},
                {id:3, name: "Xiaomi Smart Band 9 Pro",img: "xiaomiSmartBand9Pro.webp"},
                {id:4, name: "Xiaomi Smart Band 9",img: "xiaomiSmartBand9.webp"},
                {id:5, name: "Xiaomi Smart Band 8 Pro",img: "xiaomiSmartBand8Pro.webp"},
                {id:6, name: "Xiaomi Smart Band 8 Active",img: "xiaomiSmartBand8Active.webp"},
                {id:7, name: "Xiaomi Smart Band 8",img: "xiaomiSmartBand8.webp"},
                {id:8, name: "Xiaomi Smart Band 7 NFC",img: "xiaomiSmartBand7Nfc.webp"},
                {id:9, name: "Redmi Smart Band 2",img: "redmiSmartBand2.webp"},
                {id:10, name: "Xiaomi Smart Band 7 Pro",img: "xiaomiSmartBand7Pro.webp"},
                {id:11, name: "Xiaomi Smart Band 7",img: "xiaomiSmartBand7.webp"},
                {id:12, name: "Redmi Smart Band Pro",img: "redmiSmartBandPro.webp"},
                {id:13, name: "Mi Smart Band 6 NFC",img: "miSmartBand6Nfc.webp"},
                {id:14, name: "Mi Smart Band 5",img: "miSmartBand5.webp"},
                {id:15, name: "Mi Smart Band 4C",img: "miSmartBand4C.webp"},
                {id:16, name: "Mi Smart Band 6",img: "miSmartBand6.webp"},
            ]
        }, 
        {id:3, name: "TWS Earphones",
            subcategories: [
                {id:1, name: "Xiaomi Buds 5 Pro",img: "xiaomiBuds5Pro.webp"},
                {id:2, name: "Redmi Buds 6",img: "redmiBuds6.webp"},
                {id:3, name: "Redmi Buds 6 Pro",img: "redmiBuds6Pro.webp"},
                {id:4, name: "Xiaomi Buds 5",img: "xiaomiBuds5.webp"},
                {id:5, name: "Redmi Buds 6 Play",img: "redmiBuds6Play.webp"},
                {id:6, name: "Redmi Buds 6 Lite",img: "redmiBuds6Lite.webp"},
                {id:7, name: "Redmi Buds 6 Active",img: "redmiBuds6Active.webp"},
                {id:8, name: "Xiaomi Type-C Earphones",img: "xiaomiType-cEarphones.webp"},
                {id:9, name: "Xiaomi OpenWear Stereo",img: "xiaomiOpenWearStereo.webp"},
                {id:10, name: "Redmi Buds 5",img: "redmiBuds5.webp"},
                {id:11, name: "Redmi Buds 5 Pro",img: "redmiBuds5Pro.webp"},
                {id:12, name: "Redmi Buds 4 Active",img: "redmiBuds4Active.webp"},
                {id:13, name: "Xiaomi Buds 3 Star Wars Edition",img: "xiaomiBuds3.webp"},
                {id:14, name: "Xiaomi Buds 4 Pro",img: "xiaomiBuds4Pro.webp"},
                {id:15, name: "Redmi Buds Essential",img: "redmiBudsEssential.webp"},
                {id:16, name: "Xiaomi FlipBuds Pro",img: "xiaomiFlipBudsPro.webp"},
                {id:17, name: "Redmi Buds 4 Pro",img: "redmiBuds4Pro.webp"},
                {id:18, name: "Redmi Buds 4",img: "redmiBuds4.webp"},
                {id:19, name: "Xiaomi Buds 3",img: "xiaomiBuds3.webp"},
                {id:20, name: "Redmi Buds 3 Lite",img: "redmiBuds3Lite.webp"},
                {id:21, name: "Mi True Wireless Earphones 2 Pro",img: "miTrue.webp"},
                {id:22, name: "Redmi Buds 3 Pro",img: "redmiBuds3Pro.webp"},
                {id:23, name: "Redmi Buds 3",img: "redmiBuds3.webp"},
                {id:24, name: "Redmi Buds 3T Pro",img: "redmiBuds3Tpro.webp"},
            ]
        },   
     ] 
    },
    {
    id:3,
    title: "Smart Home",
    categories: [
        {
        id:1, 
        name: "TVs & HA",
            subcategories: [
                {id:1, name: "Air Conditioners",
                subcategories: [
                    {id:1, name: "Mijia Air Conditioner Pro Eco 3.5 kW",img: "MijiaAirConditioner.webp"},
                    {id:2, name: "Mijia Air Conditioner Pro Eco 2.6 kW",img: "MijiaAirConditioner.webp"},
                ]},
                {id:2, name: "TVs",
                subcategories: [
                    {id:1, name: "Xiaomi TV A Pro 32 2026",img: "XiaomiTVaPro32_2026.webp"},
                    {id:2, name: "Xiaomi TV F Pro 32 2026",img: "XiaomiTVfPro32-2026.webp"},
                    {id:3, name: "Xiaomi TV F Pro 43 2026",img: "XiaomiTVfPro43-2026.webp"},
                    {id:4, name: "Xiaomi TV F Pro 50 2026",img: "XiaomiTVfPro50-2026.webp"},
                    {id:5, name: "Xiaomi TV F Pro 55 2026",img: "XiaomiTVfPro55-2026.webp"},
                    {id:6, name: "Xiaomi TV F Pro 65 2026",img: "XiaomiTVfPro65-2026.webp"},
                    {id:7, name: "Xiaomi TV F Pro 75 2026",img: "XiaomiTVfPro75-2026.webp"},
                    {id:8, name: "Xiaomi TV F 32 2026",img: "XiaomiTVf32-2026.webp"},
                    {id:9, name: "Xiaomi TV F 43 2026",img: "XiaomiTVf43-2026.webp"},
                    {id:10, name: "Xiaomi TV F 50 2026",img: "XiaomiTVf50-2026.webp"},
                    {id:11, name: "Xiaomi TV F 55 2026",img: "XiaomiTVf55-2026.webp"},
                    {id:12, name: "Xiaomi TV F 65 2026",img: "XiaomiTVf65-2026.webp"},
                    {id:13, name: "Xiaomi TV A Pro 43 2026",img: "XiaomiTVAPro43-2026.webp"},
                    {id:14, name: "Xiaomi TV A Pro 50 2026",img: "XiaomiTVAPro50-2026.webp"},
                    {id:15, name: "Xiaomi TV A Pro 55 2026",img: "XiaomiTVAPro55-2026.webp"},
                    {id:16, name: "Xiaomi TV A Pro 65 2026",img: "XiaomiTVAPro65-2026.webp"},
                    {id:17, name: "Xiaomi TV A Pro 75 2026",img: "XiaomiTVAPro75-2026.webp"},
                    {id:18, name: "Xiaomi TV A 32 2026",img: "XiaomiTVA32-2026.webp"},
                    {id:19, name: "Xiaomi TV A 43 FHD 2026",img: "XiaomiTVA43Fhd-2026.webp"},
                    {id:20, name: "Xiaomi TV A 43 2026",img: "XiaomiTVA43-2026.webp"},
                    {id:21, name: "Xiaomi TV A 65 2026",img: "XiaomiTVA65-2026.webp"},
                    {id:22, name: "Xiaomi TV A 50 2026",img: "XiaomiTVA50-2026.webp"},
                    {id:23, name: "Xiaomi TV A 55 2026",img: "XiaomiTVA55-2026.webp"},
                    {id:24, name: "Xiaomi TV Floor Stand",img: "XiaomiTVFloorStand.webp"},
                    {id:25, name: "Xiaomi TV Max 100 2025",img: "XiaomiTVmax100-2025.webp"},
                    {id:26, name: "Xiaomi TV Max 85 2025",img: "XiaomiTVmax85-2025.webp"},
                    {id:27, name: "Xiaomi TV S Mini LED 75 2025",img: "XiaomiTVsMiniLed75-2025.webp"},
                    {id:28, name: "Xiaomi TV S Mini LED 65 2025",img: "XiaomiTVsMiniLed65-2025.webp"},
                    {id:29, name: "Xiaomi TV S Mini LED 55 2025",img: "XiaomiTVsMiniLed55-2025.webp"},
                    {id:30, name: "Xiaomi TV Max 100",img: "XiaomiTVmax100.webp"},
                    {id:31, name: "Xiaomi TV A 43 FHD 2025",img: "XiaomiTVa43FHD-2025.webp"},
                    {id:32, name: "Xiaomi TV A 32 2025",img: "XiaomiTVA32.webp"},
                    {id:33, name: "Xiaomi TV A 55 2025",img: "XiaomiTVA55.webp"},
                    {id:34, name: "Xiaomi TV A Pro 75 2025",img: "XiaomiTVAPro75-2025.webp"},
                    {id:35, name: "Xiaomi TV A Pro 65 2025",img: "XiaomiTVAPro65-2025.webp"},
                    {id:36, name: "Xiaomi TV A Pro 43 2025",img: "XiaomiTVAPro43-2025.webp"},
                    {id:37, name: "Xiaomi TV A Pro 55 2025",img: "XiaomiTVApro55-2025.webp"},
                    {id:38, name: "Xiaomi TV A 43 2025",img: "XiaomiTvA43-2025.webp"},
                    {id:39, name: "Xiaomi TV A 50 2025",img: "XiaomiTvA50-2025.webp"},
                    {id:40, name: "Xiaomi TV A 65 2025",img: "XiaomiTvA65-2025.webp"},
                    {id:41, name: "Xiaomi TV A 43 FHD",img: "XiaomiTvA43FHD.webp"},
                    {id:42, name: "Xiaomi TV A 55",img: "XiaomiTVA55.webp"},
                    {id:43, name: "Xiaomi TV A 32",img: "XiaomiTVA32.webp"},
                    {id:44, name: "Xiaomi TV A Pro 55",img: "XiaomiTVApro55.webp"},
                    {id:45, name: "Xiaomi TV A Pro 50",img: "XiaomiTVApro50.webp"},
                    {id:46, name: "Xiaomi TV A Pro 43",img: "XiaomiTVApro43.webp"},
                    {id:47, name: "Xiaomi TV A Pro 32",img: "XiaomiTVApro32.webp"},
                    {id:48, name: "Xiaomi TV F2 32” Fire TV",img: "XiaomiTVf232FireTV.webp"},
                    {id:49, name: "Xiaomi TV Q1E 55",img: "XiaomiTVQ1E55.webp"},
                    {id:50, name: "Xiaomi TV Max 86",img: "XiaomiTVMax86.webp"},
                    {id:51, name: "Xiaomi TV P1E 43",img: "XiaomiTVp1E43.webp"},
                    {id:52, name: "Xiaomi TV P1E 55",img: "XiaomiTVp1E55.webp"},
                    {id:53, name: "Xiaomi TV F2 43",img: "XiaomiTVf243.webp"},
                    {id:54, name: "Xiaomi TV F2 50",img: "XiaomiTVf250.webp"},
                    {id:55, name: "Xiaomi TV F2 55",img: "XiaomiTVf255.webp"},
                    {id:56, name: "Xiaomi TV A2 32",img: "XiaomiTVa232.webp"},
                    {id:57, name: "Xiaomi TV A2 43",img: "XiaomiTVa243.webp"},
                    {id:58, name: "Xiaomi TV A2 50",img: "XiaomiTVa250.webp"},
                    {id:59, name: "Xiaomi TV A2 55",img: "XiaomiTVa255.webp"},
                    {id:60, name: "Xiaomi TV A2 FHD 43",img: "XiaomiTVa2FHD43.webp"},
                    {id:61, name: "Xiaomi TV P1E 65",img: "XiaomiTVp1E65.webp"},
                    {id:62, name: "Xiaomi TV Q2 50",img: "XiaomiTVQ250.webp"},
                    {id:63, name: "Xiaomi TV Q2 55",img: "XiaomiTVq255.webp"},
                    {id:64, name: "Xiaomi TV Q2 65",img: "XiaomiTVq265.webp"},
                    {id:65, name: "Mi TV Q1 75",img: "MiTVq175.webp"},
                    {id:66, name: "Mi TV P1 55",img: "MiTVp155.webp"},
                    {id:67, name: "Mi TV P1 32",img: "MiTvP132.webp"},
                    {id:68, name: "Mi TV P1 50",img: "MiTvp150.webp"},
                    {id:69, name: "Mi TV P1 43",img: "MiTvp143.webp"},
                ]
                },
                {id:3, name: "TV Boxes-TV Sticks",
                subcategories: [
                    {id:1, name: "Xiaomi Tv Stick 4K(2nd Gen)",img: "XiaomiTVStick4K(2nd Gen).webp"},
                    {id:2, name: "Xiaomi TV Box S (3rd Gen)",img: "XiaomiTVboxS(3rdGen).webp"},
                    {id:3, name: "Xiaomi TV Box S (2nd Gen)",img: "XiaomiTVBoxS(2ndGen).webp"},
                    {id:4, name: "Mi TV Stick",img: "MiTVStick.webp"},
                    {id:5, name: "Mi Box S",img: "MiBoxS.webp"},
                    {id:6, name: "Xiaomi TV Stick 4K",img: "XiaomiTvStick.webp"},
                ]
                },
                {id:4, name: "Soundbars",
                subcategories: [
                    {id:1, name: "Xiaomi Soundbar Pro 2.0 ch",img: "XiaomiSoundbarPro2.0ch.webp"},
                    {id:2, name: "Xiaomi Soundbar Pro 2.1 ch",img: "XiaomiSoundbarPro2.1ch.webp"},
                    {id:3, name: "Xiaomi Soundbar 2.0 ch",img: "XiaomiSoundbar2.0ch.webp"},
                    {id:4, name: "Xiaomi Soundbar 3.1 ch",img: "XiaomiSounbar3.1.webp"},
                ]
                },
                {id:5, name: "Projectors",
                subcategories: [
                    {id:1, name: "Xiaomi Projector Multi-angle Stand",img: "XiaomiProjectorMulti-angleStand.webp"},
                    {id:2, name: "Xiaomi Smart Projector L1 Pro",img: "XiaomiSmartProjectorL1Pro.webp"},
                    {id:3, name: "Xiaomi Smart Projector L1",img: "XiaomiSmartProjectorL1.webp"},
                    {id:4, name: "Mi 4K Laser Projector 150",img: "Mi4kLaserProjector150.webp"},
                    {id:5, name: "Mi Smart Projector 2",img: "MiSmartProjector2.webp"},
                    {id:6, name: "Mi Smart Projector 2 Pro",img: "MiSmartProjector2Pro.webp"},
                    {id:7, name: "Mi Ambient Light Rejecting Projector Screen 100",img: "MiAmbientLightRejectingProjector.webp"},
                    {id:8, name: "Mi Smart Compact Projector",img: "MiSmartCompactProjector.webp"},
                ]
                },
                {id:6, name: "Speakers",
                subcategories: [
                    {id:1, name: "Xiaomi Sound Party",img: "XiaomiSoundParty.webp"},
                    {id:2, name: "Xiaomi Desktop Speaker",img: "XiaomiDesktopSpeaker.webp"},
                    {id:3, name: "Xiaomi Bluetooth Speaker",img: "XiaomiBluetoothSpeaker.webp"},
                    {id:4, name: "Xiaomi Bluetooth Speaker Mini",img: "XiaomiBluetoothSpeakerMini.webp"},
                    {id:5, name: "Xiaomi Sound Outdoor",img: "XiaomiSoundOutdoor.webp"},
                    {id:6, name: "Xiaomi Sound Pocket",img: "XiaomisoundPocket.webp"},
                    {id:7, name: "Xiaomi Smart Speaker Lite",img: "XiaomiSmartSpeakerLite.webp"},
                    {id:8, name: "Mi Smart Speaker",img: "MiSmartSpeaker.webp"},
                    {id:9, name: "Mi Compact Bluetooth Speaker 2",img: "MiCompactBluetoothSpeaker2.webp"},
                    {id:10, name: "Xiaomi Smart Speaker IR Control",img: "XiaomiSmartspeakerIrControl.webp"},
                    {id:11, name: "Mi Portable Bluetooth Speaker",img: "MiPortableBluetoothSpeaker.webp"},
                    {id:12, name: "Mi Portable Bluetooth Speaker (16W)",img: "MiPortableBlueToothSpeaker(16W).webp"},
                ]
                },
                {id:7, name: "Microphones",
                subcategories:[
                    {id:1, name: "Xiaomi Karaoke Microphone", img: "XiaomiKaraokeMicrophone.webp"},
                ]
                },
                {id:8, name: "Smart Clocks",
                subcategories:[
                        {id:1, name: "Mi Smart Clock", img: "MiSmartClock.webp"},
                      
                    ]
                },
            ]
        },
        {
        id:2, 
        name:"Environment Appliance",
            subcategories: [
                {id:1, name: "Air Purifiers",
                subcategories: [
                    {id:1, name: "Xiaomi Smart Pet Care Air Purifier",img: "XiaomiSmartPetCareAirPurifier.webp"},
                    {id:2, name: "Xiaomi Smart Air Purifier Elite",img: "XiaomiSmartAirPurifierElite.webp"},
                    {id:3, name: "Xiaomi Smart Air Purifier 4",img: "XiaomiSmartAirPurifier4.webp"},
                    {id:4, name: "Xiaomi Smart Air Purifier 4 Pro",img: "XiaomiSmartAirPurifier4Pro.webp"},
                    {id:5, name: "Xiaomi Smart Air Purifier 4 Compact",img: "XiaomiSmartAirPurifier4Compact.webp"},
                    {id:6, name: "Xiaomi Smart Air Purifier 4 Lite",img: "XiaomiSmartAirPurifier4Lite.webp"},
                    
                ]
                },
                {id:2, name: "Fans",
                subcategories: [
                    {id:1, name: "Xiaomi Smart Standing Air Circulation Fan",img: "XiaomiSmartStandingAir.webp"},
                    {id:2, name: "Xiaomi Smart Desktop Air Circulation Fan",img: "XiaomiSmartDesktopAirCirculationFan.webp"},
                    {id:3, name: "Xiaomi Smart Tower Fan 2",img: "XiaomiSmartTowerFan2.webp"},
                    {id:4, name: "Xiaomi Rechargeable Mini Fan",img: "XiaomiRechargeableMiniFan.webp"},
                    {id:5, name: "Mi Smart Standing Fan Pro",img: "MiSmartStandingFanPro.webp"},
                    {id:6, name: "Xiaomi Smart Tower Fan",img: "XiaomiSmartTowerFan.webp"},
                    {id:7, name: "Xiaomi Smart Standing Fan 2 Pro",img: "XiaomiSmartStandingFan2Pro.webp"},
                    {id:8, name: "Mi Smart Standing Fan 2",img: "MiSmartStandingFan2.webp"},
                ]
                },
                {id:3, name: "Heaters",
                subcategories: [
                        {id:1, name: "Xiaomi Smart Graphene Heater", img: "XiaomiSmartGrapheneHeater.webp"},
                        {id:2, name: "Xiaomi Desktop Heater", img: "XiaomiDesktopHeater.webp"},
                        {id:3, name: "Xiaomi Fan Heater", img: "XiaomiFanHeater.webp"},
                        {id:4, name: "Mi Space Heater S", img: "MISpaceHeaterS.webp"},
                        {id:5, name: "Xiaomi Smart Tower Heater Lite", img: "XiaomiSmartTowerHeaterLite.webp"},
                    ]
                },
                {id:4, name: "Humidifiers",
                subcategories: [
                    {id:1, name: "Xiaomi Smart Evaporative Humidifier",img: "XiaomiSmartEvaportive.webp"},
                    {id:2, name: "Xiaomi Smart Humidifier 2",img: "XiaomiSmartHumidifier2.webp"},
                    {id:3, name: "Xiaomi Smart Humidifier 2 Lite",img: "XiaomiHumidifier2Lite.webp"},

                ]
                },
                {id:5, name: "Dehumidifiers",
                subcategories: [
                    {id:1, name: "Xiaomi Smart Inverter Dehumidifier",img: "XiaomiSmartInverterDehumidifier.webp"},
                    {id:2, name: "Xiaomi Smart Dehumidifier Lite",img: "XiaomiSmartDehumidifierLite.webp"},
                ]
                },
                {id:6, name: "Temperature and Humidity Monitors",
                subcategories: [
                    {id:1, name: "Xiaomi Smart Temperature and Humidity Monitor 3 Mini",img: "XiaomiSmartTemperatureAndHumidityMonitor3Mini.webp"},
                    {id:2, name: "Xiaomi Smart Temperature and Humidity Monitor 3",img: "XiaomiSmartTemperaturAndHumidityMonitor3.webp"},
                    {id:3, name: "Xiaomi Temperature and Humidity Monitor Clock",img: "XiaomiTempurature3.webp"},
                ]
                },
                {id:7, name: "Environment Appliances Accessories",
                subcategories: [
                    {id:1, name: "Xiaomi Smart Pet Care Air Purifier Filter",img: "XiaomiSmartPetCareAirPurifier.webp"},
                    {id:2, name: "Xiaomi Smart Scent Diffuser Refill",img: "XiaomiSmartScentDiffuserRefill.webp"},
                    {id:3, name: "Xiaomi Smart Scent Diffuser",img: "XiaomiSmartScentDiffuser.webp"},
                    {id:4, name: "Mi Wireless Switch",img: "MiWirelessSwitch.webp"},
                    {id:5, name: "Xiaomi Smart Evaporative Humidifier Filter",img: "XiaomiSmartEvaporativeHumidifierFilter.webp"},
                    {id:6, name: "Xiaomi Smart Air Purifier 4 Lite Filter Pro",img: "XiaomiSmartAirPurifier4LiteFilterPro.webp"},
                    {id:7, name: "Xiaomi Smart Air Purifier 4 Compact Filter Pro",img: "XiaomiSmartAirPurifier4CompactFilterPro.webp"},
                    {id:8, name: "Xiaomi Smart Air Purifier Elite Filter",img: "XiaomiSmartAirPurifierEliteFilter.webp"},
                    {id:9, name: "Xiaomi Smart Air Purifier 4 Compact Filter",img: "XiaomiSmartAirPurifier4CompactFilter.webp"},
                    {id:10, name: "Xiaomi Smart Air Purifier 4 Lite Filter",img: "XiaomiSmartAirPurifier4LiteFilter.webp"},
                    {id:11, name: "Xiaomi Smart Air Purifier 4 Filter",img: "XiaomiSmartAirPurifier4Filter.webp"},
                    {id:12, name: "Xiaomi Smart Air Purifier 4 Pro Filter",img: "XiaomiSmartAirPurifier4ProFilter.webp"},
                ]
            }
            ]
        },
        {
        id:3, 
        name:"Vacuum Cleaners",
            subcategories: [
            {id:1, name: "Robot Vacuums",
                subcategories: [
                {id:1, name: "Xiaomi Robot Vacuum H40",img: "XiaomiRobotVacuumH40.webp"},
                {id:2, name: "Xiaomi Robot Vacuum S40",img: "XiaomiRobotVacuumS40.webp"},
                {id:3, name: "Xiaomi Robot Vacuum S40C",img: "XiaomiRobotVacuumS40c.webp"},
                {id:4, name: "Xiaomi Robot Vacuum X20 Pro",img: "XiaomiRobotVacuumX20Pro.webp"},
                {id:5, name: "Xiaomi Robot Vacuum X20 Max",img: "XiaomiRobotVacuumX20Max.webp"},
                {id:6, name: "Xiaomi Robot Vacuum S20+",img: "XiaomiRobotVacuumS20+.webp"},
                {id:7, name: "Xiaomi Robot Vacuum S20",img: "XiaomiRobotVacuumS20.webp"},
                {id:10, name: "Xiaomi Robot Vacuum E5",img: "XiaomiRobotVacuumE5.webp"},
                {id:11, name: "Xiaomi Robot Vacuum X20",img: "XiaomiRobotVacuumX20.webp"},
                {id:12, name: "Xiaomi Robot Vacuum E10C",img: "XiaomiRobotVacuumE10c.webp"},
                {id:13, name: "Xiaomi Robot Vacuum T12",img: "XiaomiRobotVacuumT12.webp"},
                {id:14, name: "Xiaomi Robot Vacuum E10",img: "XiaomiRobotVacuumE10.webp"},
                {id:15, name: "Xiaomi Robot Vacuum X10",img: "XiaomiRobotVacuumX10.webp"},
                {id:16, name: "Xiaomi Robot Vacuum S10+",img: "XiaomiRobotVacuumS10+.webp"},
                {id:17, name: "Xiaomi Robot Vacuum S10",img: "XiaomiRobotVacuumS10.webp"},
                {id:18, name: "Mi Robot Vacuum-Mop 2 Lite",img: "MiRobotVacuumMop2Lite.webp"},
                {id:19, name: "Xiaomi Robot Vacuum S10T",img: "XiaomiRobotVacuumS10T.webp"},
                {id:20, name: "Xiaomi Robot Vacuum X10+",img: "XiaomiRobotVacuumx10+.webp"},
                {id:21, name: "Xiaomi Robot Vacuum-Mop 2S",img: "XiaomiRobotVacuum-Mop2S.webp"},
                {id:22, name: "Mi Robot Vacuum-Mop 2 Ultra",img: "MiRobotVacuumMop2Ultra.webp"},
                {id:23, name: "Mi Robot Vacuum-Mop 2",img: "MiRobotVacuumMop2.webp"},
                {id:24, name: "Mi Robot Vacuum-Mop 2 Pro",img: "MiRobotVacuumMop2Pro.webp"},
                ]
            },
            {id:2, name: "Stick Vacuums",
            subcategories: [
                {id:1, name: "Xiaomi Vacuum Cleaner G20",img: "XiaomiVacuumCleanerG20.webp"},
                {id:2, name: "Xiaomi Vacuum Cleaner G20 Max",img: "XiaomiVacuumCleanerG20Max.webp"},
                {id:3, name: "Xiaomi Vacuum Cleaner G20 Lite",img: "XiaomiVacuumCleanerG20Lite.webp"},
                {id:4, name: "Xiaomi Vacuum Cleaner G10 Plus",img: "XiaomiVacuumCleanerG10Plus.webp"},
                {id:5, name: "Xiaomi Vacuum Cleaner G9 Plus",img: "XiaomiVacuumCleanerG9Plus.webp"},
                {id:6, name: "Xiaomi Vacuum Cleaner G11",img: "XiaomiVacuumCleanerG11.webp"},
                {id:7, name: "Xiaomi Vacuum Cleaner Light",img: "XiaomiVacuumCleanerLight.webp"},
                {id:8, name: "Xiaomi Vacuum Cleaner G9",img: "XiaomiVacuumCleanerG9.webp"},
            ]
            },
            {id:3, name: "Wet-Dry Vacuum",
            subcategories: [
                {id:1, name: "Xiaomi Truclean W20 Wet Dry Vacuum",img: "XiaomiTrucleanW20WetDryVacuum.webp"},
                {id:2, name: "Xiaomi Truclean W10 Ultra Wet Dry Vacuum",img: "XiaomiTrucleanW10UltraWetDryVacuum.webp"},
                {id:3, name: "Xiaomi Truclean W10 Pro Wet Dry Vacuum",img: "XiaomiTrucleanW10ProWetDryVacuum.webp"},
                ]
            },
            {id:4, name: "Handheld Vacuums",
            subcategories: [
                {id:1, name: "Xiaomi Dust Mite Vacuum Cleaner Pro",img: "XiaomiDustMiteVacuumCleanerPro.webp"},
                {id:2, name: "Xiaomi Dust Mite Vacuum Cleaner",img: "XiaomiDustMiteVacuumCleaner.webp"},
                {id:3, name: "Mi Vacuum Cleaner Mini (EU)",img: "MiVacuumCleanerMini(EU).webp"},]
            },
            {id:5, name: "Vacuum Cleaners Accessories",
                subcategories: [
                    {id:1, name: "Xiaomi Robot Vacuum S40C Mop Pad",img: "XiaomiRobotVacuumS40CMopPad.webp"},
                    {id:2, name: "Xiaomi Robot Vacuum S20 Accessories",img: "XiaomiRobotVacuumS20Accessories.webp"},
                    {id:3, name: "Xiaomi Truclean W20 Wet Dry Vacuum Roller Brushbar",img: "XiaomiTrucleanW20WetDryVacuumRollerBrushbar.webp"},
                    {id:4, name: "Xiaomi Truclean W20 Wet Dry Vacuum Filter 2-Pack",img: "XiaomiTrucleanW20WetDryVacuumFilterPack2.webp"},
                    {id:5, name: "Xiaomi Vacuum Cleaner G20/G20 Max Filter Kit",img: "XiaomiVacuumCleanerG20G20MaxFilterKit.webp"},
                    {id:6, name: "Xiaomi Dust Mite Vacuum Cleaner Filter (2-Pack)",img: "XiaomiDustMiteVacuumCleanerFilter(2-Pack).webp"},
                    {id:7, name: "Xiaomi Dust Mite Vacuum Cleaner Pro Filter (2-Pack)",img: "XiaomiDustMiteVacuumCleanerProFilter(2-Pack).webp"},
                    {id:8, name: "Xiaomi Robot Vacuum E5 Accessories",img: "XiaomiRobotVacuumE5Accessories.webp"},
                    {id:9, name: "Xiaomi Vacuum Cleaner G20 Lite Filter Kit",img: "XiaomiVacuumCleanerG20LiteFilterKit.webp"},
                    {id:10, name: "Xiaomi Robot Vacuum S10+ Mop Pad",img: "XiaomiRobotVacuumS10+MopPad.webp"},
                    {id:11, name: "Xiaomi Vacuum Cleaner G11 Filter",img: "XiaomiVacuumCleanerG11Filter.webp"},
                    {id:12, name: "Mi Robot Vacuum-Mop 2 Ultra Auto-empty Station",img: "MiRobotVacuum-Mop2UltraAuto-emptyStation.webp"},
                ]
            }
                ]
        }, 
        {
        id:4, 
        name:"Cooking Appliances",
            subcategories: [
                {id:1, name: "Kettles",
                subcategories: [
                    {id:1, name: "Xiaomi Double Wall Electric Kettle",img: "XiaomiDoubleWallElectricKettle.webp"},
                    {id:2, name: "Xiaomi Smart Kettle 2 Pro",img: "XiaomiSmartKettle2Pro.webp"},
                    {id:3, name: "Xiaomi Multifunctional Kettle",img: "XiaomiMultifunctionalKettle.webp"},
                    {id:4, name: "Xiaomi Electric Kettle 2 Lite",img: "XiaomiElectricKettle2Lite.webp"},
                    {id:5, name: "Xiaomi Insulated Kettle 1.8L",img: "XiaomiInsulatedKettle1.8L.webp"},
                    {id:6, name: "Xiaomi Electric Glass Kettle",img: "XiaomiElectricGlassKettle.webp"},
                    {id:7, name: "Mi Smart Kettle Pro",img: "MiSmartKettlePro.webp"},
                    {id:8, name: "Xiaomi Electric Kettle 2",img: "XiaomiElectricKettle2.webp"}

                ]
                },
                {id:2, name: "Air Fryers",
                subcategories: [
                    {id:1, name: "Xiaomi Air Fryer 6.5L",img: "XiaomiAirFryer6.5L.webp"},
                    {id:2, name: "Xiaomi Dual Zone Air Fryer 10L",img: "XiaomiDualZoneAirFryer10L.webp"},
                    {id:3, name: "Xiaomi Air Fryer Essential 6L",img: "XiaomiAirFryerEssential6L.webp"},
                    {id:4, name: "Xiaomi Smart Air Fryer 5.5L",img: "XiaomiSmartAirFryer5.5L.webp"},
                    {id:5, name: "Xiaomi Smart Air Fryer 4.5L",img: "XiaomiSmartAirFryer4.5L.webp"},
                    {id:6, name: "Xiaomi Smart Air Fryer 6.5L",img: "XiaomiSmartAirFryer6.5L.webp"},
                    {id:7, name: "Xiaomi Smart Air Fryer Pro 4L",img: "XiaomiSmartAirFryerPro4L.webp"},
                    {id:8, name: "Xiaomi Air Fryer 6L",img: "XiaomiAirFryer6L.webp"},
                    {id:9, name: "Mi Smart Air Fryer 3.5L",img: "MiSmartAirFryer3.5L.webp"},

                ]
                },
                {id:3, name: "Cooking Robots",
                subcategories: [
                    {id:1, name: "Xiaomi Smart Cooking Robot",img: "XiaomiSmartCookingRobot.webp"},
                ]
                },
                {id:4, name: "Induction Cookers",
                subcategories: [
                    {id:1, name: "Xiaomi Induction Cooker Lite",img: "XiaomiInductionCookerLite.webp"},
                    
                ]
                },
                {id:5, name: "Rice Cookers",
                subcategories: [
                    {id:1, name: "Xiaomi Multifunctional IH Rice Cooker 3L",img: "XiaomiMultifunctionalIRiceCooker3L.webp"},
                    {id:2, name: "Xiaomi Multifunctional Rice Cooker 4L",img: "XiaomiMultifunctionalIRiceCooker4L.webp"},
                    {id:3, name: "Xiaomi Multifunctional Rice Cooker 1.5L",img: "XiaomiMultifunctionalIRiceCooker1.5L.webp"},
                    {id:4, name: "Xiaomi Smart Multifunctional Rice Cooker",img: "XiaomiSmartMultifunctionalRiceCooker.webp"},
                ]
                },
                {id:6, name: "Electrical Cookers",
                subcategories: [
                    {id:1, name: "Xiaomi Multifunctional Cooker 1.5L",img: "XiaomiMultifunctionalCooker1.5L.webp"},
                    {id:2, name: "Xiaomi Multifunctional Hot Pot Cooker 6L",img: "XiaomiMultifunctionalHotPotCooker6L.webp"},
                    {id:3, name: "Xiaomi Electric Pressure Cooker 4.8L",img: "XiaomiElectricPressureCooker4.8L.webp"},
                ]
                },
                {id:7, name: "Microwave Oven",
                subcategories: [
                    {id:1, name: "Xiaomi Microwave Oven",img: "XiaomiMicrowaveOven.webp"},
                 
                ]
                },
                {id:8, name: "Toasters",
                subcategories: [
                    {id:1, name: "Xiaomi Smart Toaster",img: "XiaomiToaster.webp"},
                ]
                },
                {id:9, name: "Coffee Machine",
                subcategories: [
                    {id:1, name: "Xiaomi Semi-automatic Espresso Machine",img: "XiaomiSemi-automaticEspressoMachine.webp"},
                ]
                },
                {id:10, name: "Cooking Appliances Accessories",
                subcategories: [
                        {id:1, name: "Xiaomi Faucet Water Purifier",img: "XiaomiFaucetWaterPurifier.webp"},
                        {id:2, name: "Xiaomi Smart Filtered Water Dispenser Filter PPC1",img: "XiaomiSmartFilteredWaterDispenserFilterPPC1.webp"},
                        {id:3, name: "Xiaomi Smart Filtered Water Dispenser Composite Filter RO1",img: "XiaomiSmartFilteredWaterDispenserCompositeFilterRO1.webp"},
                        {id:4, name: "Xiaomi Instant Hot Water Dispenser Tube",img: "XiaomiInstantHotWaterDispenserTube.webp"},
                        {id:5, name: "Xiaomi Faucet Water Purifier Filter",img: "XiaomiFaucetWaterPurifierFilter.webp"},
                    ]
                }
            ]
        }, 
        {
        id:5, 
        name:"Home Security",
            subcategories: [
                {id:1, name: "Security Cameras",
                subcategories: [
                    {id:1, name: "Xiaomi Outdoor Camera CW100 Dual",img: "XiaomiOutdoorCameraCw100Dual.webp"},
                    {id:2, name: "Xiaomi Smart Camera C100",img: "XiaomiSmartCameraC100.webp"},
                    {id:3, name: "Xiaomi Smart Camera C500 Dual",img: "XiaomiSmartCameraC500Dual.webp"},
                    {id:4, name: "Xiaomi Smart Camera C700°",img: "XiaomiSmartCameraC700.webp"},
                    {id:5, name: "Xiaomi Outdoor Camera CW500 Dual",img: "XiaomiOutdoorCameraCw500Dual.webp"},
                    {id:6, name: "Xiaomi Outdoor Camera CW700S",img: "XiaomiOutdoorCameraCw700S.webp"},
                    {id:7, name: "Xiaomi Smart Camera C300 Dual",img: "XiaomiSmartCameraC300Dual.webp"},
                    {id:8, name: "Xiaomi Outdoor Camera Base Station",img: "XiaomiOutdoorCameraBaseStation.webp"},
                    {id:9, name: "Xiaomi Smart Camera C301",img: "XiaomiSmartCameraC301.webp"},
                    {id:10, name: "Xiaomi Outdoor Camera BW500",img: "XiaomiOutdoorCameraBW500.webp"},
                    {id:11, name: "Xiaomi Outdoor Camera Solar Panel (BW Series)",img: "XiaomiOutdoorCameraSolarPanel....webp"},
                    {id:12, name: "Xiaomi Outdoor Camera BW300",img: "XiaomiOutdoorCameraBW300.webp"},
                    {id:13, name: "Xiaomi Outdoor Camera CW300",img: "XiaomiOutdoorCameraCW300.webp"},
                    {id:14, name: "Xiaomi Solar Outdoor Camera BW400 Pro Set",img: "XiaomiSolarOutdoorCameraBW400ProSet.webp"},
                    {id:15, name: "Xiaomi Smart Camera C500 Pro",img: "XiaomiSmartCameraC500Pro.webp"},
                    {id:16, name: "Xiaomi Outdoor Camera CW 400",img: "XiaomiOutdoorCameraCW400.webp"},
                    {id:17, name: "Xiaomi Outdoor Camera AW300",img: "XiaomiOutdoorCameraAW300.webp"},
                    {id:18, name: "Xiaomi Smart Camera C400",img: "XiaomiSmartCameraC400.webp"},
                    {id:19, name: "Xiaomi Smart Camera C200",img: "XiaomiSmartCameraC200.webp"},
                    {id:20, name: "Xiaomi Outdoor Camera AW200",img: "XiaomiOutdoorCameraAW200.webp"},
                    {id:21, name: "Xiaomi Smart Camera C300",img: "XiaomiSmartCameraC300.webp"},
                    {id:22, name: "Mi Camera 2K Magnetic Mount",img: "MiCamera2kMagneticMount.webp"},
                    {id:23, name: "Mi 360° Camera (1080p)",img: "Mi360Camera(1080P).webp"},
                    {id:24, name: "Mi 360° Home Security Camera 2K",img: "Mi360HomeSecurityCamera2K.webp"},
                    {id:25, name: "Mi Wireless Outdoor Security Camera 1080p",img: "MiWirelessOutdoorSecurityCamera1080p.webp"},
                    {id:26, name: "Mi 360° Home Security Camera 2K Pro",img: "Mi360HomeSecurityCamera2KPro.webp"}
                ]
                },
                {id:2, name: "Smart Doorbels",
                subcategories:[
                    {id:1, name: "Xiaomi Smart Doorbell 3S",img: "XiaomiSmartDoorbell3S.webp"},
                    {id:2, name: "Xiaomi Smart Doorbell 3",img: "XiaomiSmartDoorbel3.webp"}
                ]
                },
                {id:3, name: "Smart Door Locks",
                    subcategories:[
                        {id:1, name: "Xiaomi Smart door lock NFC Card",img: "XiaomiSmartDoorLockNFCCrad.webp"},
                        {id:2, name: "Xiaomi Automatic Smart Door Lock",img: "XiaomiAutomaticSmartDoorLock.webp"}
                    ]
                },
                {id:4, name: "Smart Sensors & Hubs",
                subcategories:[
                    {id:1, name: "Xiaomi 5-in-1 Type-C Hub",img: "Xiaomi5-in-1Type-CHub.webp"},
                    {id:2, name: "Xiaomi motion sensor 2s",img: "XiaomiMotionSensor2s.webp"},
                    {id:3, name: "Xiaomi Smart Home Hub 2",img: "XiaomiSmartHomeHub2.webp"},
                    {id:4, name: "Mi Window and Door Sensor",img: "MiWindowAndDoorSensor.webp"},
                    {id:5, name: "Mi Door and Window Sensor 2",img: "MiDoorAndWindowSensor2.webp"}
                ]
                },
                {id:5, name: "Smart Plugs",
                subcategories:[{id:1, name: "Xiaomi Smart Plug 2 (Wifi)",img: "XiaomiSmartPlug2(Wifi).webp"} ]},
            ]
        },
        {
        id:6,
        name:"Kitchen Appliance",
        subcategories: [
            {id:1, name: "Water Dispensers",
             subcategories:[
                {id:1, name: "Xiaomi Smart Electric Hot Water Dispenser 5L",img: "XiaomiSmartElectricHotWaterDispenser5L.webp"},
                {id:2, name: "Xiaomi Instant Hot Water Dispenser",img: "XiaomiInstantHotWaterDispenser.webp"},
                {id:3, name: "Xiaomi Smart Water Dispenser (Hot and Cold)",img: "XiaomiSmartWaterDispenser(HotandCold).webp"},
                {id:4, name: "Xiaomi Smart Filtered Water Dispenser Pro",img: "XiaomiSmartFilteredWaterDispenserPro.webp"}

            ]
            },
            {id:2, name: "Blenders",
            subcategories:[
                {id:1, name: "Xiaomi Portable Blender",img: "XiaomiPortableBlender.webp"},
                {id:2, name: "Xiaomi Blender Pro",img: "XiaomiBlenderPro.webp"},
                {id:3, name: "Xiaomi Blender",img: "XiaomiBlender.webp"},
                {id:4, name: "Xiaomi Smart Blender",img: "XiaomiSmartBlender.webp"}
            ]
            }
        ]
        },
        {
        id:7,
        name:"Smart Lightings",
        subcategories: [
            {id:1, name: "Indoor Lightings",
            subcategories:[
                {id:1, name: "Xiaomi Smart Ceiling Light D20",img: "XiaomiSmartCeilingLightD20.webp"},
                {id:2, name: "Xiaomi Smart Ceiling Light D40",img: "XiaomiSmartCeilingLightD40.webp"},
                {id:3, name: "Xiaomi Smart Ceiling Light D30",img: "XiaomiSmartCeiliingLightD30.webp"},
                {id:4, name: "Xiaomi Smart Floor Lamp",img: "XiaomiSmartFloorLamp.webp"},
                {id:5, name: "Xiaomi LED Desk Lamp 2",img: "XiaomiLedDeskLamp.webp"},
                {id:6, name: "Xiaomi Night Light 3",img: "XiaomiNightLight3.webp"},
                {id:7, name: "Xiaomi Desk Lamp Lite",img: "XiaomiDeskLampLite.png"},
                {id:8, name: "Xiaomi Magnetic Reading Light Bar",img: "XiaomiMagneticReadingLightBar.webp"},
                {id:9, name: "Xiaomi Flexible Rechargeable Lamp",img: "XiaomiFlexibleRechargeableLamp.webp"},
                {id:10, name: "Xiaomi Smart Lightstrip",img: "XiaomiSmartLightstrip.webp"},
                {id:11, name: "Mi Motion-Activated Night Light 2 Bluetooth",img: "MiMotionActivatedNightLight2Bluetooth.webp"},
                {id:12, name: "Xiaomi Smart Lightstrip Pro",img: "XiaomiSmartLightstripPro.webp"},
                {id:13, name: "Mi Computer Monitor Light Bar",img: "MiComputerMonitorLightBar.webp"},
                {id:14, name: "Mi Motion-Activated Night Light 2",img: "MiMotion-ActivatedNightLight2.webp"},
                {id:15, name: "Mi LED Desk Lamp 1S",img: "MiLedDeskLamp1S.webp"},
                {id:16, name: "Mi Bedside Lamp 2",img: "MiBedsideLamp2.webp"}
            ]
            },
            {id:2, name: "Smart Bulbs",
            subcategories:[
                {id:1, name: "Xiaomi Smart LED Bulb (White and Color)",img: "XiaomiSmartLEDBulb(WhiteandColor).webp"},
                {id:2, name: "Mi Smart LED Bulb (Warm White)",img: "MiSmartLEDBulb(WarmWhite).webp"},
                {id:3, name: "Mi LED Smart Bulb Essential White and Color",img: "MiLEDSmartBulbEssentialWhiteandColor.webp"},
                {id:4, name: "Mi LED Smart Bulb",img: "MiLedSmartBulb.webp"}
            ]
            }
        ]
        }
    ] 
    },
    {
    id:4,
    title: "Lifestyle",
    categories: [
        {
        id:1, 
        name: "Outdoors",
            subcategories: [
                {id:1, name: "Scooters",
                subcategories: [
                    {id:1, name:"Xiaomi Electric Scooter 5 Plus Seat", img: "XiaomiElectricScooter5PlusSeat.webp"},
                    {id:2, name:"Xiaomi Electric Scooter 5 Plus", img: "XiaomiElectricScooter5Plus.webp"},   
                    {id:3, name:"Xiaomi Riding Helmet", img: "XiaomiRidingHelmet.webp"},
                    {id:4, name:"Xiaomi Electric Scooter 5 Max", img: "XiaomiElectricScooter5Max.webp"},
                    {id:5, name:"Xiaomi Electric Scooter 5 Pro", img: "XiaomiElectricScooter5Pro.webp"},
                    {id:6, name:"Xiaomi Electric Scooter 5", img: "XiaomiElectricScooter5.webp"},
                    {id:7, name:"Xiaomi Electric Scooter Elite", img: "XiaomiElectricScooterElite.webp"},
                    {id:8, name:"Xiaomi Electric Scooter 4 Pro (2nd Gen)", img: "XiaomiElectricScooter4Pro(2gen).webp"},
                    {id:9, name:"Xiaomi Electric Scooter 4 Lite (2nd Gen)", img: "XiaomiElectricScooter4Lite(2ndGen).webp"},
                    {id:10, name:"Xiaomi Electric Scooter 4 Pro Max", img: "XiaomiElectricScooter4ProMax.webp"},
                    {id:11, name:"Xiaomi Electric Scooter 4 Pro Plus", img: "XiaomiElectricScooter4ProPlus.webp"},
                    {id:12, name:"Xiaomi Electric Scooter Fast Charger", img: "XiaomiElectricScooterFastCharger.webp"},
                    {id:13, name:"Xiaomi Electric Scooter 4 Go", img: "XiaomiElectricScooter4Go.webp"},
                    {id:14, name:"Xiaomi Electric Scooter 4", img: "XiaomiElectricScooter4.webp"},
                    {id:15, name:"Xiaomi Electric Scooter 4 Lite", img: "XiaomiElectricScooter4Lite.webp"},
                    {id:16, name:"Xiaomi Electric Scooter 4 Ultra", img: "XiaomiElectricScooter4Ultra.webp"},
                    {id:17, name:"Xiaomi Electric Scooter Pneumatic Tire (8.5\")", img: "XiaomiElectricScooterPenumatic.webp"},
                    {id:18, name:"Xiaomi Commuter Helmet", img: "XiaomiCommuterHelmet.webp"},
                    {id:19, name:"Xiaomi Electric Scooter Riding Gloves", img: "XiaomiElectricScooterRidingGloves.webp"},  
                    {id:20, name:"Xiaomi Electric Scooter Storage Bag", img: "XiaomiElectricScooterStroageBag.webp"},
                    {id:21, name:"Xiaomi Electric Scooter Cable Lock", img: "XiaomiElectricScooterCableLock.webp"},
                    {id:22, name:"Xiaomi Electric Scooter 4 Pro", img: "XiaomiElectricScooter4Pro.webp"},
                    {id:23, name:"Mi Electric Scooter 3", img: "MiElectricScooter3.webp"},
                    {id:24, name:"Xiaomi Electric Scooter 3 Lite", img: "XiaomiElectricScooter3Lite.webp"},
                    {id:25, name:"Mi Electric Scooter Pro 2 Mercedes-AMG Petronas F1 Team Edition", img: "MiElectricScooterPro2Mercedes-AMGPetronasF1TeamEdition.webp"},
                ]
                },
                {id:2, name: "Air Compressors",
                subcategories: [
                    {id:1, name:"Xiaomi Portable Electric Air Compressor 2", img: "XiaomiPortableElectricAirCompressor2.webp"},
                    {id:2, name:"Xiaomi Portable Electric Air Compressor 1S", img: "XiaomiPortableElectricAirCompressor1S.webp"}
                ]
                },
                {id:3, name: "Camping Lantern",
                subcategories: [
                    {id:1, name:"Xiaomi Multi-function Camping Lantern", img: "XiaomiMulti-functionCampingLantern.webp"},
                ]
                },
                {id:4, name: "Luggages",
                subcategories: [
                    {id:1, name:"Xiaomi Expandable Luggage", img: "XiaomiExpandableLuggage.webp"},
                    {id:2, name:"Xiaomi Front Pocket Carry-on Luggage 20\"", img: "XiaomiFrontPocketCarry-onLuggege20.webp"},   
                    {id:3, name:"Xiaomi Front Opening Luggage", img: "XiaomiFrontOpeningLuggage.webp"},
                    {id:4, name:"Xiaomi Aluminum Frame Luggage", img: "XiaomiAluminumFrameLuggage.webp"},
                    {id:5, name:"Xiaomi Luggage Classic Pro", img: "XiaomiLuggageClassicPro.webp"}]
                },
                {id:5, name: "Bags",
                 subcategories: [
                    {id:1, name:"Xiaomi Business Backpack", img: "XiaomiBusinessBackpack.webp"},
                    {id:2, name:"Xiaomi Roll Top Casual Backpack", img: "XiaomiRollTopCasualBackpack.webp"},
                    {id:3, name:"Xiaomi Sports Fanny Pack", img: "XiaomiSportsFannyPack.webp"},
                    {id:4, name:"Xiaomi Commuter Backpack", img: "XiaomiCoomuterBackpack.webp"}

                 ]
                },
                {id:6, name: "Glasses",
                 subcategories: [
                    {id:1, name:"Xiaomi Smart Audio Glasses Replacement Kit", img: "XiaomiSmartAudioGlassesReplacementKit.webp"},
                    {id:2, name:"Xiaomi Smart Audio Glasses", img: "XiaomiSmartAudioGlasses.webp"},
                    {id:3, name:"Xiaomi Blue light Blocking Glasses", img: "XiaomiBlueLightBlockingGlasses.webp"},
                    {id:4, name:"Xiaomi Sport Sunglasses", img: "XiaomiSportSunglasses.webp"},
                    {id:5, name:"Xiaomi Square Sunglasses", img: "XiaomiSquareSunglasses.webp"},
                    {id:6, name:"Xiaomi Polarized Fitover Sunglasses", img: "XiaomiPolarizedFitoverSungglasses.webp"},
                    {id:7, name:"Xiaomi Nylon Polarized Sunglasses", img: "XiaomiNylonPolarizedSunglasses.webp"}
                 ]
                }
            ]
        },
        {
        id:2, 
        name:"Office",
            subcategories: [
                {id:1, name: "Ink Pens",
                subcategories: [
                    {id:1, name:"Xiaomi High-capacity Gel Pen (10-Pack)", img: "XiaomiHigh-capacityGelPen(10-Pack).webp"},
                    {id:2, name:"Xiaomi High-capacity Gel Pen (5-Pack)", img: "XiaomiHigh-capacityGelPen(5-Pack).webp"},   
                    {id:3, name:"Xiaomi Ballpoint Pen (10-Pack)", img: "XiaomiBallpointPen(10-Pack).webp"},
                    {id:4, name:"Mi High-capacity Ink Pen", img: "MiHigh-capacityInkPen.webp"}]
                },
                {id:2, name: "Keyboards and Mouse",
                subcategories: [
                    {id:1, name:"Xiaomi Wireless Mouse Comfort Edition", img: "XiaomiWirelessMouseComfortEdition.webp"},
                    {id:2, name:"Xiaomi Dual-mode Wireless Mouse 2", img: "Xiaomidual-modeWirelessMouse.webp"},   
                    {id:3, name:"Xiaomi Gaming Mouse Lite", img: "XiaomiGamingMouseLite.webp"},
                    {id:4, name:"Xiaomi Wireless Mouse Lite 2", img: "XiaomiWirelessMouseLite2.webp"},
                    {id:5, name:"Xiaomi Wireless Mouse 3", img: "XiaomiWirelessMouse3.webp"},
                    {id:6, name:"Mi Dual Mode Wireless Mouse", img: "MiDualModeWirelessMouse.webp"},
                    {id:7, name:"Xiaomi Wireless Keyboard and Mouse Combo", img: "XiaomiWirelessKeyboardandMouseCombo.webp"},
                    {id:8, name:"Xiaomi Wireless Mouse Lite", img: "XiaomiWirelessMouseLite.webp"}]
                },
                {id:3, name: "Writing Tablets",
                subcategories: [
                    {id:1, name:"Xiaomi LCD Writing Tablet 13.5\" (Color Edition)", img: "XiaomiLCDWritingTablet13.5(ColorEdition).webp"},
                    {id:2, name:"Mi LCD Writing Tablet", img: "MiLCDWritingTablet.webp"}]
                },
                {id:4, name: "Photo Printers",
                subcategories: [
                    {id:1, name:"Xiaomi Portable Photo Printer 1S", img: "XiaomiPortablePhotoPrinter1S.webp"},
                    {id:2, name:"Xiaomi Instant Photo Printer 1S Set", img: "XiaomiInstantPhotoPrinter1sSet.webp"}]
                },
                {id:5, name: "Wi-Fi Range Extenders",
                subcategories: [
                    {id:1, name:"Xiaomi Wi-Fi Range Extender AX1500", img: "XiaomiWifiRangeExtenderAx1500.webp"},
                    {id:2, name:"Xiaomi Wi-Fi Range Extender N300", img: "XiaomiWifiRangeExtenderN3000.webp"},   
                    {id:3, name:"Mi WiFi Range Extender AC1200", img: "MiWiFiRangeExtenderAC1200.webp"},
                    {id:4, name:"Mi WiFi Range Extender Pro", img: "MiWi-FiRangeExtenderPro.webp"},
                    ]
                },
                {id:6, name: "Routers",
                subcategories: [
                    {id:1, name:"Xiaomi Mesh System BE3600 Pro", img: "XiaomiMeshSystemBE3600Pro.webp"},
                    {id:2, name:"Xiaomi Router BE3600", img: "XiaomiRouterBE3600.webp"},   
                    {id:3, name:"Xiaomi Mesh System AC1200", img: "XiaomiMeshSystemAC1200.webp"},
                    {id:4, name:"Xiaomi Mesh System AX3000 NE", img: "XIaomiMEshSystemAX3000NE.webp"},
                    {id:5, name:"Xiaomi Router AX3000T", img: "XiaomiRouterAX300T.webp"},
                    {id:6, name:"Xiaomi Router AX1500", img: "XiaomiRouterAX1500.webp"},
                    {id:7, name:"Xiaomi 4G CPE AX3000 Cat 12", img: "Xiaomi4GCPEAX3000Cat12.webp"},
                    {id:8, name:"Xiaomi 5G CPE Pro", img: "Xiaomi5GCPEpro.webp"},
                    {id:9, name:"Mi Router 4C (White)", img: "MiRouter4C(White).webp"},
                    {id:10, name:"Xiaomi Mesh System AX3000（2-Pack)", img: "XiaomiMeshSystemAx3000(2Pack).webp"},
                    {id:11, name:"Mi Router 4A Gigabit Edition", img: "MiRouter4AGigabitEdition.webp"},
                    {id:12, name:"Xiaomi Router AX3200", img: "XiaomiRouterAX3200.webp"},
                    {id:13, name:"Mi Router AX9000", img: "MiRouterAx9000.webp"},
                    {id:14, name:"Mi Router AX1800", img: "MiRouterAx1800.webp"},
                    {id:15, name:"Mi AIoT Router AX3600", img: "MiAlotRouterAx3600.webp"},
                    {id:16, name:"Mi Router 4A", img: "MiRouter4A.webp"},]
                },
                {id:7, name: "Monitors",
                subcategories: [
                    {id:1, name:"Xiaomi 4K Monitor A27Ui", img: "Xiaomi4kMonitorA27Ui.webp"},
                    {id:2, name:"Xiaomi 2K Monitor A27Qi", img: "Xiaomi2kMonitorA27Qi.webp"},   
                    {id:3, name:"Xiaomi 2K Gaming Monitor G27Qi", img: "Xiaomi2KGamingMonitorG27Qi.webp"},
                    {id:4, name:"Xiaomi Gaming Monitor G24i", img: "XiaomiGamingMonitorG24i.webp"},
                    {id:5, name:"Xiaomi Mini LED Gaming Monitor G Pro 27i", img: "XiaomiMiniLEDGamingMonitorGPro27i.webp"},
                    {id:6, name:"Xiaomi Curved Gaming Monitor G34WQi", img: "XiaomiCurvedGamingMonitorG34WQi.webp"},
                    {id:7, name:"Xiaomi Monitor A24i", img: "XiaomiMonitorA24i.webp"},
                    {id:8, name:"Xiaomi Gaming Monitor G27i", img: "XiaomiGamingMonitorG27i.webp"},
                    {id:9, name:"Xiaomi Monitor A27i", img: "XiaomiMonitorA27i.webp"},
                    {id:10, name:"Xiaomi Monitor A22i", img: "XiaomiMonitorA22i.webp"},
                    {id:11, name:"Xiaomi Curved Gaming Monitor 30", img: "XiaomiCurvedGamingMonitor30.webp"},
                    {id:12, name:"Mi 23.8'' Desktop Monitor 1C", img: "Mi23.8DesktopMonitor1c.webp"},
                    {id:13, name:"Mi Desktop Monitor 27", img: "MiDesktopMonitor27.webp"},
                    {id:14, name:"Mi 2K Gaming Monitor 27", img: "MiGamingMonitor27.webp"}
                    ]
                },
                {id:8, name: "Power Strips",
                subcategories: [
                    {id:1, name:"Xiaomi 20W Power Strip", img: "Xiaomi20wPowerStrip.webp"},
                    {id:2, name:"Xiaomi 65W Power Dock", img: "Xiaomi65WPowerDock.webp"},]
                },
                {id:9, name: "Flash Drives",
                subcategories: [
                    {id:1, name:"Xiaomi Dual-interface Flash Drive", img: "XiaomiDualinterfaceFlashDrive.webp"}]
                }
            ]
        },
        {
        id:3, 
        name:"Health & Fitness",
            subcategories: [
                {id:1, name: "Scales",
                subcategories: [
                    {id:1, name:"Xiaomi Smart Scale S200", img: "XiaomiSmartScaleS200.webp"},
                    {id:2, name:"Xiaomi Body Composition Scale S400", img: "XiaomiBodyCompositionScaleS400.webp"},   
                    {id:3, name:"Mi Smart Scale 2", img: "MiSmartScale2.webp"}]
                },
                {id:2, name: "Massage Guns",
                subcategories: [
                    {id:1, name:"Xiaomi Massage Gun 2", img: "XiaomiMassageGun2.webp"},
                    {id:2, name:"Xiaomi Massage Gun Mini 2", img: "XiaomiMassageGunMini2.webp"},
                    {id:3, name:"Xiaomi Massage Gun Mini", img: "XiaomiMassageGunMini.webp"},
                    {id:4, name:"Xiaomi Massage Gun", img: "XiaomiMassageGun.webp"},]
                },
                {id:3, name: "Water Bottles",
                subcategories: [
                    {id:1, name:"Xiaomi Sport Water Bottle", img: "XiaomiSportWaterBottle.webp"},
                    {id:2, name:"Xiaomi Straw Mug", img: "XiaomiStrawMug.webp"},
                    {id:3, name:"Xiaomi Tritan Water Bottle", img: "XiaomiTritanWaterBottle.webp"},
                    {id:4, name:"Xiaomi Insulated Water Bottle", img: "XiaomiInsulatedWaterBottle.webp"}]
                },
                {id:4, name: "Pets Care",
                subcategories: [
                    {id:1, name:"Xiaomi Smart Pet Fountain 2 Filter", img: "XiaomiSmartPetFountain2Filter.webp"},
                    {id:2, name:"Xiaomi Smart Pet Fountain 2", img: "XiaomiSmartPetFountain2.webp"},
                    {id:3, name:"Xiaomi Smart Pet Food Feeder 2 Desiccant Cartridge", img: "XiaomiSmartPetFoodFeeder2DesiccantCartridge.webp"},
                    {id:4, name:"Xiaomi Smart Pet Food Feeder 2", img: "XiaomiSmartPetFoodFeeder2.webp"},
                    {id:5, name:"Xiaomi Smart Pet Fountain", img: "XiaomiSmartPetFountain.webp"},
                    {id:6, name:"Xiaomi Smart Pet Food Feeder", img: "XiaomiSmartPetFoodFeeder.webp"},
                    {id:7, name:"Xiaomi Smart Pet Fountain Filter", img: "XiaomiSmartPetFountainFilter.webp"},
                    {id:8, name:"Xiaomi Smart Pet Food Feeder Desiccant Cartridge", img: "XiaomiSmartPetFoodFeederDesiccantCartridge.webp"}]
                },
                {id:5, name: "Clothing Care",
                subcategories: [
                    {id:1, name:"Xiaomi Handheld Steam Iron", img: "XiaomiHandheldSteamIron.webp"},
                    {id:2, name:"Xiaomi Lint Remover", img: "XiaomiLintRemover.webp"},
                    {id:3, name:"Xiaomi Standing Garment Steamer", img: "XiaomiStandingGarmentSteamer.webp"},
                    {id:4, name:"Xiaomi Handheld Garment Steamer", img: "XiaomiHandheldGarmentSteamer.webp"}]
                },
                {id:6, name: "Soap Dispensers",
                subcategories: [
                    {id:1, name:"Xiaomi Automatic Soap Dispenser", img: "XiaomiAutomaticSoapDispenser.webp"},
                    {id:2, name:"Xiaomi Automatic Soap Dispenser 1S", img: "XiaomiAutomaticSoapDispenser1S.webp"}]
                },
                {id:7, name: "Health & Fitness Accessories", 
                subcategories: [{id:1, name:"Xiaomi Smart Jump Rope", img: "XiaomiSmartJumpRope.webp"}]}]
        },
        {
        id:4, 
        name:"Personal Care",
            subcategories: [
                {id:1, name: "Oral Care",
                subcategories: [
                    {id:1, name:"Xiaomi Oscillation Electric Toothbrush", img: "XiaomiOscillationElectricToothBrush.webp"},
                    {id:2, name:"Xiaomi Water Flosser 2", img: "XiaomiWaterFlosser2.webp"},   
                    {id:3, name:"Xiaomi Smart Electric Toothbrush T501", img: "XiaomiSmartElectricToothbrushT501.webp"},
                    {id:4, name:"Xiaomi Electric Toothbrush T302", img: "XiaomiElectricToothBrushT302.webp"},
                    {id:5, name:"Xiaomi Electric Toothbrush T700", img: "XiaomiElectricTootBrushT700.webp"},
                    {id:6, name:"Mi Smart Electric Toothbrush T500", img: "MiSmartElectricToothBrushT500.webp"},]
                },
                {id:2, name: "Hair Clippers",
                subcategories: [
                    {id:1, name:"Xiaomi Hair Clipper 2", img: "XiaomiHairCliper2.webp"},
                    {id:2, name:"Xiaomi Hair Clipper", img: "XiaomiHairClipper.webp"}]
                },
                {id:3, name: "Electric Shavers",
                subcategories: [
                    {id:1, name:"Xiaomi Electric Shaver S200", img: "XiaomiElectricShaverS200.webp"},
                    {id:2, name:"Xiaomi Nose Hair Trimmer", img: "XiaomiNoseHairTrimmer.webp"},   
                    {id:3, name:"Xiaomi Portable Dual Blade Electric Shaver", img: "XiaomiPortableDualBladeElectricShaver.webp"},
                    {id:4, name:"Xiaomi Electric Shaver S101", img: "XiaomiElectricShaverS101.webp"},
                    {id:5, name:"Xiaomi Electric Shaver S301", img: "XiaomiElectricShaverS301.webp"},
                    {id:6, name:"Xiaomi UniBlade Trimmer", img: "XiaomiUniBladeTrimmer.webp"},
                    {id:7, name:"Xiaomi Grooming Kit Pro", img: "XiaomiGroomingKitPro.webp"},
                    {id:8, name:"Mi 5-Blade Electric Shaver", img: "Mi5-BladeElectricShaver.webp"},
                ]
                },
                {id:4, name: "Hair Dryers",
                subcategories: [
                    {id:1, name:"Xiaomi High-speed Ionic Hair Dryer", img: "XiaomiHughSpeedLonicHairDryer.webp"},
                    {id:2, name:"Xiaomi Compact Hair Dryer H101", img: "XiaomiCompactHairDryerH101.webp"},   
                    {id:3, name:"Mi Ionic Hair Dryer H300", img: "MiLonicHairDryerH300.webp"},
                    {id:4, name:"Xiaomi Water Ionic Hair Dryer H500", img: "XiaomiWaterIonicHairDryerH500.webp"}]
                },
                {id:5, name: "Hair Straightener Brushes",
                subcategories: [
                    {id:1, name:"Xiaomi Cordless Hair Straightener Brush", img: "XiaomiCordlessHairStraigehtenerBrush.webp"}]
                },
                {id:6, name: "Personal Care Accessories",
                subcategories: [
                    {id:1, name:"Xiaomi Oscillation Electric Toothbrush Replacment Heads Soft", img: "XiaomiOscillationElectricToothbrushReplacmentHeadsSoft.webp"},
                    {id:2, name:"Xiaomi Oscillation Electric Toothbrush Pro", img: "XiaomiOscillationElectricToothbrushPro.webp"},   
                    {id:3, name:"Xiaomi Oscillation Electric Toothbrush Replacement Heads (Clean)", img: "XiaomiOscillationElectricToothbrushReplacementHeads(Clean).webp"},
                    {id:4, name:"Xiaomi Electric Shaver S200 Replacement Head", img: "XiaomiElectricShaverS200ReplacementHead.webp"},
                    {id:5, name:"Xiaomi Water Flosser Replacement Tips", img: "XiaomiWaterFlosserReplacmentTips.webp"},
                    {id:6, name:"Xiaomi Smart Electric Toothbrush T501 Replacement Heads (White Pro)", img: "XiaomiSmartElectricToothbrushT501ReplacementHeads(WhitePro).webp"},
                    {id:7, name:"Xiaomi Portable Dual Blade Electric Shaver Replacement Head", img: "XiaomiPortableDualBladeElectricShaverReplacementHead.webp"},
                    {id:8, name:"Xiaomi Electric Toothbrush T302 Replacement Heads", img: "XiaomiElectricToothbrushT302ReplacementHeads.webp"},
                    {id:9, name:"Xiaomi Electric Shaver S301 Replacement Head", img: "XiaomiElectricShaverS301ReplacementHead.webp"},
                    {id:10, name:"Xiaomi Electric Shaver S101 Replacement Head", img: "XiaomiElectricShaverS101ReplacementHead.webp"},
                    {id:11, name:"Xiaomi UniBlade Trimmer Replacement Head", img: "XiaomiUniBladeTrimmerReplacementHead.webp"},
                    {id:12, name:"Mi 5-Blade Electric Shaver Replacement Head", img: "Mi5-BladeElectricShaverReplacementHead.webp"},
                    {id:13, name:"Xiaomi Electric Toothbrush T700 Replacement Heads", img: "XiaomiElectricToothbrushT700ReplacementHeads.webp"},
                    {id:14, name:"Mi Electric Shaver S500 Replacement Head", img: "MiElectricShaverS500ReplacementHead.webp"}
                ]
                }
            ]
        }, 
        {
        id:5, 
        name:"Tools",
        subcategories: [
                {id:1, name: "Pressure Washers",
                subcategories: [
                    {id:1, name:"Xiaomi Cordless Pressure Washer", img: "XiaomiCordlessPressureWasher.webp"}
                ]
                },
                {id:2, name: "Laser Measures",
                subcategories: [
                    {id:1, name:"Xiaomi Smart Laser Measure", img: "XiaomiSmartLaserMeasure.webp"}
                ]
                },
                {id:3, name: "Screwdrivers",
                subcategories: [
                    {id:1, name:"Xiaomi Electric Precision Screwdriver", img: "XiaomiElectricPrecisionScrewdriver.webp"},
                    {id:2, name:"Mi 16-in-1 Ratchet Screwdriver", img: "Mi16-in-1RatchetScredriver.webp"},
                ]
                },
                {id:4, name: "Flashlights",
                subcategories: [
                    {id:1, name:"Xiaomi Multi Function Flashlight", img: "XiaomiMultiFunctionFlashlight.webp"}
                ]
                },
                {id:5, name: "Cordless Drills",
                subcategories: [
                    {id:1, name:"Xiaomi 12V Max Brushless Cordless Drill", img: "Xiaomi12VMaxBrushlessCordlessDrill.webp"}
                ]
                },
                {id:6, name: "Selfie Sticks",
                subcategories: [
                    {id:1, name:"Xiaomi Zoom Floor Selfie Stick Tripod 62\"", img: "XiaomiZoomFloorSelfieStickTripod62.webp"},
                    {id:2, name:"Xiaomi Selfie Stick Tripod Mini", img: "XiaomiSelfieStickTripodMini.webp"}
                ]
                }
            ]
        },  
        {
        id:6,
        name:"Chargings",
        subcategories: [
            {id:1, name: "Power Banks",
            subcategories: [
                    {id:1, name:"Xiaomi Super Slim Magnetic Power Bank 5000", img: "XiaomiSuperSlimMagneticPowerBank5000.webp"},
                    {id:2, name:"Xiaomi 33W Magnetic Power Bank 10000 (Integrated Cable)", img: "Xiaomi33WMagneticPowerBank10000(IntegratedCable).webp"},   
                    {id:3, name:"Xiaomi Power Bank 20000 (Integrated Cable)", img: "XiaomiPowerBank20000(IntegratedCable).webp"},
                    {id:4, name:"Xiaomi 212W HyperCharge Power Bank 24500", img: "Xiaomi212WHyperChargePowerBank24500.webp"},
                    {id:5, name:"Xiaomi 212W HyperCharge Power Bank 25000", img: "Xiaomi212WHyperChargePowerBank25000.webp"},
                    {id:6, name:"Xiaomi 165W Power Bank 10000 (Integrated Cable)", img: "Xiaomi165WPowerBank10000(IntegratedCable).webp"},
                    {id:7, name:"Xiaomi 33W Power Bank 10000 (Integrated Cable)", img: "Xiaomi33WPowerBank10000(IntegratedCable).webp"},
                    {id:8, name:"Xiaomi Magnetic Power Bank 5000", img: "XiaomiMagneticPowerBank5000.webp"},
                    {id:9, name:"Xiaomi Ultra Slim Power Bank 5000mAh", img: "XiaomiUltraSlimPowerBank500mAh.webp"},
                    {id:10, name:"Xiaomi Power Bank 10000mAh 22.5W Lite", img: "XiaomiPowerBnak10000mAh22.5wLite.webp"},
                    {id:11, name:"Xiaomi 33W Power Bank 20000mAh (Integrated Cable)", img: "Xiaomi33WPowerBank20000mAh(IntegratedCable).webp"},
                    {id:12, name:"Xiaomi 18W Power Bank 30000mAh", img: "Xiaomi18WPowerBank30000mAh.webp"},
                    {id:13, name:"Xiaomi Power Bank 10000mAh (Integrated Cable)", img: "XiaomiPowerBank10000mAh(IntegratedCable).webp"},
                    {id:14, name:"Xiaomi Magnetic Power Bank 6000mAh", img: "XiaomiMagneticPowerBank6000mAh.webp"},
                    {id:15, name:"Xiaomi 33W Power Bank 10000mAh Pocket Edition Pro", img: "Xiaomi33WPowerBank10000mAhPocketEditionPro.webp"},
                    {id:16, name:"10000 mAh Mi Wireless Power Bank", img: "10000mAhMiWirelessPowerBank.webp"},
                    {id:17, name:"10000 mAh Mi Power Bank 3 Ultra Compact", img: "10000mAhMiPowerBank3UltraCompact.webp"},
                    {id:18, name:"Mi 50w Power Bank 20000mAh", img: "Mi50wPowerBank20000mAh.webp"},
                    {id:19, name:"Xiaomi 10W Wireless Power Bank 10000", img: "Xiaomi10wWirelessPowerBank10000.webp"},
                    {id:20, name:"20,000 mAh Redmi Fast Charge Power Bank", img: "20000mAhRedmiFastChargePowerBank.webp"},
                    {id:21, name:"10000mAh Mi 18W Fast Charge Power Bank 3", img: "10000mAhMi18WFastChargePowerBank3.webp"}
                ]
            },
            {id:2, name: "Power Adapters",
            subcategories: [
                    {id:1, name:"Xiaomi 67W HyperCharge Power Adapter (Type-A)", img: "Xiaomi67WHyperChargePowerAdapter(Type-A).webp"},
                    {id:2, name:"Xiaomi 33W Nano Power Adapter (USB-C)", img: "Xiaomi33WNanoPowerAdapter(USB-C).webp"},   
                    {id:3, name:"Xiaomi 90W HyperCharge Power Adapter (3-Port)", img: "Xiaomi90WHyperChargePowerAdapter(3-Port).webp"},
                    {id:4, name:"Xiaomi 33W Charging Combo (Type-A)", img: "Xiaomi33WChargingCombo(Type-A).webp"},
                    {id:5, name:"Xiaomi 90W HyperCharge Combo (Type-A)", img: "Xiaomi90WHyperChargeCombo(Type-A).webp"},
                    {id:6, name:"Xiaomi 120W HyperCharge Combo (Type-A)", img: "Xiaomi120WHyperChargeCombo(Type-A).webp"},
                    {id:7, name:"Xiaomi 67W HyperCharge Combo (Type-A)", img: "Xiaomi67WHyperChargeCombo(Type-A).webp"},
                    {id:8, name:"Xiaomi 67W GaN charger 2C1A", img: "Xiaomi67WGanCharger2C1A.webp"},
                    {id:9, name:"Xiaomi 67W Car Charger (USB-A + Type-C)", img: "Xiaomi67WCarCharger(USB-A+Type-C).webp"},
                    {id:10, name:"Xiaomi 120W Charging Combo (Type-A)", img: "Xiaomi120WChargingCombo(Type-A).webp"},
                    {id:11, name:"Xiaomi 65W GaN Charger (Type-A +Type-C) EU", img: "Xiaomi65WGaNCharger(Type-A+Type-C)EU.webp"},
                    {id:12, name:"Xiaomi 67W Charging Combo (Type-A)", img: "Xiaomi67WChargingCombo(Type-A).webp"},
                    {id:13, name:"Xiaomi 33W Charging Combo (Type-A)", img: "Xiaomi33WChargingCombo(Type-A).webp"},
                    {id:14, name:"Mi 33W Wall Charger (Type-A + Type-C)", img: "Mi33WWallCharger(Type-A+Type-C).webp"},
                    {id:15, name:"Mi 20W charger (Type-C)", img: "Mi20wCharger(Type-C).webp"},
                    {id:16, name:"Mi 65W Fast Charger with GaN Tech", img: "Mi65WFastChargerWithGaNTech.webp"}
                ]
            },
            {id:3, name: "Wireless Chargings",
            subcategories: [
                    {id:1, name:"Xiaomi 50W Wireless Charging Stand Pro", img: "Xiaomi50WWirelessChargingStandPro.webp"},
                    {id:2, name:"Xiaomi 80W Adaptive Wireless Charging Stand", img: "Xiaomi80WAdaptiveWirelessChargingStand.webp"},   
                    {id:3, name:"Xiaomi 50W Wireless Car Charger", img: "Xiaomi50wWirelessCarCharger.webp"},
                    {id:4, name:"Mi 80W Wireless Charging Stand", img: "Mi80wWirelessChargingStand.webp"},
                    {id:5, name:"Mi 20W Wireless Charging Stand", img: "Mi20wWirelssChargingStand.webp"},
                    {id:6, name:"Mi 20W Wireless Car Charger", img: "Mi20wWirelessCarCharger.webp"},
                    {id:7, name:"Xiaomi 50W Wireless Charging Stand", img: "Xiaomi50wWirelessChargingStand.webp"}
                ]
            },
            {id:4, name: "Cables",
            subcategories: [
                    {id:1, name:"Xiaomi 3A Braided USB-C to USB-C Cable (1m)", img: "Xiaomi3ABraidedUSB-CtoUSB-CCable(1m).webp"},
                    {id:2, name:"Xiaomi 3A USB-A to USB-C Cable (1m)", img: "Xiaomi3AUSB-AtoUSB-CCable(1m).webp"},   
                    {id:3, name:"Xiaomi 6A High-Speed USB4 Braided USB-C to USB-C Cable (1m)", img: "Xiaomi6AHigh-SpeedUSB4BraidedUSB-CtoUSB-CCable(1m).webp"},
                    {id:4, name:"Xiaomi 6A Type-A to Type-C Cable", img: "Xiaomi6AType-AtoType-CCable.webp"}
                ]
            }
        ]
        }]
    }, 
    {
    id:5,
    title:"POCO",
    categories: [
        {id:1, name: "POCO F Series",
         subcategories: [
          {id:1, name: "Poco F7",img: "pocoF7.webp"},
          {id:2, name: "Poco F7 Ultra",img: "pocoF7ultra.webp"},
          {id:3, name: "Poco F7 Pro",img: "pocoF7pro.webp"},
          {id:4, name: "Poco F6",img: "pocoF6.webp"},
          {id:5, name: "Poco F6 Pro",img: "pocoF6pro.webp"},
         ],
         subcategories2: [
                    {id:1, name:"POCO F7 Ultra", img: "ULTRA7.webp", desc: "Flagship Snapdragon® 8 Elite"},
                    {id:2, name:"POCO F7 Pro", img: "pocoF7pro.webp", desc: "Flagship Snapdragon® 8 Gen 3"},   
                    {id:3, name:"POCO F7", img: "pocoF7.webp", desc: "Flagship Snapdragon® 8s Gen 4"}
                ]
        },
        {id:2, name: "POCO X Series",
         subcategories: [
          {id:1, name: "Poco X7",img: "pocoX7.webp"},
          {id:2, name: "Poco X7 Pro",img: "pocoX7pro.webp"},
          {id:3, name: "Poco X6 Pro",img: "pocoX6pro.webp"},
          {id:4, name: "Poco X6",img: "pocoX6.webp"},
          {id:5, name: "Poco X5 Pro 5G",img: "pocoX5pro_5g.webp"},
         ],
         subcategories2: [
                    {id:1, name:"POCO X7 Pro", img: "POCOX7ULTRA.webp",desc: "Flagship Dimensity 8400-Ultra"},
                    {id:2, name:"POCO X7", img: "pocoX7.webp", desc:"Powerful Dimensity 7300-Ultra"},   
                    {id:3, name:"POCO X6 Pro", img: "pocoX6pro.webp", desc:"Flagship MediaTek Dimensity 8300-Ultra"},
                ]
        },
        {id:3, name: "POCO M Series",
        subcategories: [
                    {id:1, name:"POCO M7", img: "1pocoM7.webp"},
                    {id:2, name: "Poco M7 Pro 5G",img: "pocoM7Pro_5g.webp"},
                    {id:3, name:"POCO M6", img: "pocoM6.webp"},
                    {id:4, name: "Poco M6 Pro",img: "pocoM6pro.webp"},
                    {id:5, name: "Poco M5s",img: "pocoM5s.webp"},
                ],
         subcategories2: [
                    {id:1, name:"POCO M7 Pro 5G", img: "POCOM7.webp",desc:"Massive 7000mAh (typ) battery"},
                    {id:2, name:"POCO M6 Pro", img: "pocoM6pro.webp",desc:"Powerful Dimensity 7025-Ultra"}
                ]
        },
        {id:4, name: "POCO C Series",
         subcategories:[
             {id:1, name: "Poco C71",img: "c71Poco.webp"},
             {id:2, name: "Poco C75",img: "pocoC75.webp"},
             {id:3, name: "Poco C61",img: "pocoC61.webp"},
             {id:4, name: "Poco C65",img: "pocoC65.webp"},
         ],
         subcategories2: [
                    {id:1, name:"POCO C71", img: "POCOC71.webp",desc:"Massive 6000mAh (typ) battery Immersive 6.9'' display"},
                    {id:2, name:"POCO C75", img: "pocoC75.webp",desc:"Powerful octa-core processor"},   
                    {id:3, name:"POCO C61", img: "pocoC61.webp",desc:"Immersive 6.88'' display"},
                    
                ]
        },

        {
            id:5, name: "POCO AloT Products",
            subcategories2: [
                {id:1, name:"POCO Pad", img: "POCOPAD2.webp",desc:"12.1\" 120Hz 2.5K Display"}
            ]
        }
    ]
    }  
    ]

export default data;
