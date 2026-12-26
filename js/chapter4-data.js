window.KOEI_CHAPTER4 = {
  "locations": {
    "PORT": {
      "name": "彦根港",
      "bg": "port",
      "desc": "運航を休止している乗船場の向こうに、静かな湖面が広がっている。岸壁には数人の釣り人がいる。",
      "people": [
        "c4Fisher"
      ],
      "requires": [
        "INTRO_DONE"
      ]
    },
    "KIRYU": {
      "name": "桐生屋・店内",
      "bg": "kiryu",
      "desc": "焼き物や資料が並ぶ、静かな桐生屋の店内。",
      "people": [
        "soichiro",
        "sojiro",
        "saya"
      ],
      "requires": [
        "HIKONE_CAR"
      ]
    },
    "CASTLE": {
      "name": "彦根城",
      "bg": "castle",
      "desc": "石垣の上に天守が見える。",
      "people": [
        "c4Guide"
      ],
      "requires": [
        "KIRYU_INTRO_DONE"
      ]
    },
    "TOURIST": {
      "name": "彦根観光案内所",
      "bg": "tourist",
      "desc": "観光資料が棚に並び、窓辺に案内カウンターがある。",
      "people": [
        "c4Clerk"
      ],
      "requires": [
        "TOURIST_LEAD"
      ]
    },
    "PARK": {
      "name": "八幡公園駐車場",
      "bg": "park",
      "desc": "石段の傍らの駐車場には、数台の車が止まっている。",
      "people": [
        "c4Walker"
      ],
      "requires": [
        "KIRYU_INTRO_DONE"
      ]
    },
    "KILN": {
      "name": "信楽の窯元・外観",
      "bg": "kiln",
      "desc": "窯元の建物の奥に、作業場がある。",
      "people": [],
      "requires": [
        "SAYA_SHIGARAKI"
      ]
    },
    "WORKSHOP": {
      "name": "信楽の窯元・室内",
      "bg": "workshop",
      "desc": "棚にさまざまな陶器が並び、奥には作業台がある。",
      "people": [
        "c4Potter",
        "c4Potter2"
      ],
      "requires": [
        "SAYA_SHIGARAKI"
      ]
    },
    "LAKE": {
      "name": "守山の湖岸",
      "bg": "lake",
      "desc": "琵琶湖の向こうに比良の山々が見える。",
      "people": [
        "c4Lakeside"
      ],
      "requires": [
        "MOR_UNLOCK"
      ]
    },
    "MANSION": {
      "name": "リゾートマンション・外観",
      "bg": "mansion",
      "desc": "湖岸に面したマンションの前には、駐車場がある。",
      "people": [],
      "requires": [
        "MOR_CAR_INITIAL"
      ]
    },
    "PARKING": {
      "name": "マンション・駐車場",
      "bg": "parking",
      "desc": "建物の前に、区画線の引かれた駐車場がある。",
      "people": [],
      "requires": [
        "MOR_CAR_DEST"
      ]
    },
    "ENTRANCE": {
      "name": "マンション・エントランス",
      "bg": "entrance",
      "desc": "共用玄関の奥に管理人室がある。",
      "people": [
        "c4Manager"
      ],
      "requires": [
        "MOR_CAR_INITIAL"
      ]
    }
  },
  "actions": [
    {
      "id": "port_night",
      "where": "PORT",
      "command": "ask",
      "label": "昨夜のこと",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "昨夜もここで釣りをされていたんですか"
        },
        {
          "speaker": "c4Fisher",
          "text": "ええ。よくここに来るんですよ"
        }
      ],
      "target": "c4Fisher"
    },
    {
      "id": "port_car",
      "where": "PORT",
      "command": "ask",
      "label": "灰色の車について",
      "requires": [],
      "flags": [
        "HIKONE_CAR"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "灰色のセダンを見かけませんでしたか"
        },
        {
          "speaker": "c4Fisher",
          "text": "ああ、見ましたよ"
        },
        {
          "speaker": "shichijo",
          "text": "どんな車だったか覚えていますか"
        },
        {
          "speaker": "c4Fisher",
          "text": "灰色のセダンだったのは覚えていますがね"
        }
      ],
      "target": "c4Fisher"
    },
    {
      "id": "port_scar",
      "where": "PORT",
      "command": "ask",
      "label": "車の擦り傷について",
      "requires": [
        "HACHIMAN_SCAR"
      ],
      "flags": [
        "HIKONE_SCAR"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "左の後ろに目立つ擦り傷はありませんでしたか"
        },
        {
          "speaker": "c4Fisher",
          "text": "そういえば、左の後ろに大きな傷がありましたね。街灯の下に止まっていたので覚えていますよ"
        },
        {
          "speaker": "shichijo",
          "text": "運転していた人は分かりますか"
        },
        {
          "speaker": "c4Fisher",
          "text": "いや、そこまでは見てませんね"
        }
      ],
      "target": "c4Fisher"
    },
    {
      "id": "envelope",
      "where": "KIRYU",
      "command": "ask",
      "label": "久我清志について",
      "requires": [],
      "flags": [
        "ENVELOPE"
      ],
      "lines": [
        {
          "speaker": "soichiro",
          "text": "ニュースで知りました。まさか、あんなことになるとは……"
        },
        {
          "speaker": "shichijo",
          "text": "紗月さんの行方は、まだ分かっていません"
        },
        {
          "speaker": "soichiro",
          "text": "七条さん、実はこんなものが届きましてね"
        },
        {
          "narrator": "宗一郎が封筒を差し出した。"
        }
      ],
      "target": "soichiro"
    },
    {
      "id": "open_envelope",
      "where": "KIRYU",
      "command": "search",
      "label": "封筒",
      "requires": [
        "ENVELOPE"
      ],
      "flags": [
        "ENVELOPE_OPEN"
      ],
      "lines": [
        {
          "narrator": "中には一枚の写真と手紙が入っている。"
        }
      ]
    },
    {
      "id": "letter",
      "where": "KIRYU",
      "command": "search",
      "label": "手紙",
      "requires": [
        "ENVELOPE_OPEN"
      ],
      "flags": [
        "E01"
      ],
      "lines": [
        {
          "narrator": "「今朝、彦根でこの女性を見かけました。」"
        }
      ],
      "image": "letter.svg"
    },
    {
      "id": "photo",
      "where": "KIRYU",
      "command": "search",
      "label": "写真",
      "requires": [
        "ENVELOPE_OPEN"
      ],
      "flags": [
        "E02"
      ],
      "lines": [
        {
          "narrator": "城を背景に紗月が立っている。"
        }
      ],
      "image": "photo.webp",
      "notFlags": [
        "E02"
      ]
    },
    {
      "id": "photo_identify",
      "where": "KIRYU",
      "command": "search",
      "label": "写真",
      "requires": [
        "E02"
      ],
      "flags": [
        "CASTLE_IDENTIFIED"
      ],
      "lines": [
        {
          "narrator": "背景に写っているのは彦根城の天守だ。"
        }
      ],
      "image": "photo.webp"
    },
    {
      "id": "slip",
      "where": "KIRYU",
      "command": "ask",
      "label": "久我清志について",
      "requires": [
        "CONTINUE_SELF"
      ],
      "flags": [
        "SOJIRO_SLIP"
      ],
      "lines": [
        {
          "speaker": "sojiro",
          "text": "久我さんが亡くなったそうですね"
        },
        {
          "speaker": "shichijo",
          "text": "久我さんは紗月さんと会う予定だったそうです"
        },
        {
          "speaker": "sojiro",
          "text": "彦根港に待ち合わせ場所が変わったそうですね"
        },
        {
          "speaker": "shichijo",
          "text": "……"
        },
        {
          "speaker": "sojiro",
          "text": "まさか、紗月が久我さんを殺したなんてことはないでしょうね"
        },
        {
          "speaker": "shichijo",
          "text": "紗月さんが、ですか？"
        },
        {
          "speaker": "sojiro",
          "text": "いや……。変なことを言いましたね。忘れてください"
        }
      ],
      "target": "sojiro",
      "notFlags": [
        "KIRYU_INTRO_DONE"
      ]
    },
    {
      "id": "saya_initial",
      "where": "KIRYU",
      "command": "ask",
      "label": "以前隠していたものについて",
      "requires": [],
      "flags": [
        "SAYA_INITIAL"
      ],
      "lines": [
        {
          "speaker": "saya",
          "text": "大したものではありません。仕事の資料です"
        },
        {
          "speaker": "shichijo",
          "text": "そうですか"
        }
      ],
      "target": "saya",
      "notFlags": [
        "SAYA_PLAN_AVAILABLE"
      ]
    },
    {
      "id": "sojiro_satsuki",
      "where": "KIRYU",
      "command": "ask",
      "label": "紗月について",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "speaker": "sojiro",
          "text": "早く帰ってきてくれるといいんですがね"
        }
      ],
      "target": "sojiro",
      "notFlags": [
        "KIRYU_INTRO_DONE"
      ]
    },
    {
      "id": "saya_satsuki",
      "where": "KIRYU",
      "command": "ask",
      "label": "紗月について",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "speaker": "saya",
          "text": "私も心配しています"
        }
      ],
      "target": "saya",
      "notFlags": [
        "SAYA_CLEAR"
      ]
    },
    {
      "id": "saya_work",
      "where": "KIRYU",
      "command": "ask",
      "label": "最近の仕事について",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "speaker": "saya",
          "text": "いつもと変わりませんけど……"
        }
      ],
      "target": "saya"
    },
    {
      "id": "castle_photo",
      "where": "CASTLE",
      "command": "show",
      "label": "紗月の写真",
      "requires": [
        "E02"
      ],
      "flags": [
        "CASTLE_POS"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "この写真ですが、どの辺りから撮影されたものか分かりますか"
        },
        {
          "speaker": "c4Guide",
          "text": "この辺りからですね。ほら、ちょうど同じように天守が見えますよ"
        }
      ],
      "target": "c4Guide",
      "evidence": "c4Photo",
      "image": "photo.webp"
    },
    {
      "id": "castle_compare",
      "where": "CASTLE",
      "command": "search",
      "label": "写真を比較する",
      "requires": [
        "CASTLE_POS"
      ],
      "flags": [],
      "lines": [],
      "compare": "castle"
    },
    {
      "id": "castle_foot",
      "where": "CASTLE",
      "command": "ask",
      "label": "工事の足場について",
      "requires": [
        "CASTLE_FOOT",
        "CASTLE_SIGN"
      ],
      "flags": [
        "FOOT_DATE"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "この写真には足場が写っていますね"
        },
        {
          "speaker": "c4Guide",
          "text": "ああ、去年の今頃ですね。ちょうど工事をしていた時期です"
        }
      ],
      "target": "c4Guide"
    },
    {
      "id": "castle_sign",
      "where": "CASTLE",
      "command": "ask",
      "label": "催し物について",
      "requires": [
        "CASTLE_FOOT",
        "CASTLE_SIGN"
      ],
      "flags": [
        "TOURIST_LEAD"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "この看板は？"
        },
        {
          "speaker": "c4Guide",
          "text": "以前の催し物のものですね。詳しくは観光案内所に資料があると思いますよ"
        }
      ],
      "target": "c4Guide"
    },
    {
      "id": "tourist_photo",
      "where": "TOURIST",
      "command": "show",
      "label": "紗月の写真",
      "requires": [
        "E02"
      ],
      "flags": [
        "TOURIST_PHOTO"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "この看板に心当たりはありませんか"
        },
        {
          "speaker": "c4Clerk",
          "text": "ああ、こちらですね。以前の催し物の看板です"
        }
      ],
      "target": "c4Clerk",
      "evidence": "c4Photo",
      "image": "photo.webp"
    },
    {
      "id": "tourist_event",
      "where": "TOURIST",
      "command": "ask",
      "label": "催し物について",
      "requires": [
        "TOURIST_PHOTO"
      ],
      "flags": [
        "TOURIST_TALK"
      ],
      "lines": [
        {
          "speaker": "c4Clerk",
          "text": "去年の今頃のものですよ。今年はこの催しは行われていません。こちらの資料をご覧ください"
        }
      ],
      "target": "c4Clerk"
    },
    {
      "id": "tourist_doc",
      "where": "TOURIST",
      "command": "search",
      "label": "昨年の催し物の資料",
      "requires": [
        "TOURIST_TALK"
      ],
      "flags": [
        "TOURIST_DOC"
      ],
      "lines": [
        {
          "narrator": "写真に写っていたものと同じ看板が掲載されている。約1年前の催し物の資料だ。"
        }
      ],
      "image": "event.svg"
    },
    {
      "id": "nail",
      "where": "PARK",
      "command": "search",
      "label": "白いネイル飾り",
      "requires": [],
      "flags": [
        "NAIL_READY"
      ],
      "lines": [
        {
          "narrator": "昨夜、この駐車場で見つけた白い玉状のネイル飾りが2個ある。"
        }
      ],
      "image": "../evidence/ev_c3_satsuki_nail.png",
      "afterCompare": "nail"
    },
    {
      "id": "park_yesterday",
      "where": "PARK",
      "command": "ask",
      "label": "昨日のこと",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "昨日もこの辺りを散歩されていたんですか"
        },
        {
          "speaker": "c4Walker",
          "text": "ええ。毎日歩いてますから"
        }
      ],
      "target": "c4Walker"
    },
    {
      "id": "park_car",
      "where": "PARK",
      "command": "ask",
      "label": "灰色の車について",
      "requires": [
        "HIKONE_CAR"
      ],
      "flags": [
        "HACHIMAN_SCAR"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "昨日、この駐車場で灰色のセダンを見かけませんでしたか"
        },
        {
          "speaker": "c4Walker",
          "text": "灰色のセダン……。ああ、止まっていましたね"
        },
        {
          "speaker": "shichijo",
          "text": "何か特徴はありませんでしたか"
        },
        {
          "speaker": "c4Walker",
          "text": "左の後ろに擦り傷がある車でしたよ"
        },
        {
          "speaker": "shichijo",
          "text": "どんな方が乗っていましたか"
        },
        {
          "speaker": "c4Walker",
          "text": "そこまでは見ていませんね"
        }
      ],
      "target": "c4Walker"
    },
    {
      "id": "show_castle",
      "where": "KIRYU",
      "command": "show",
      "label": "彦根城の新旧比較画像",
      "requires": [
        "E03"
      ],
      "flags": [
        "SHOW_CASTLE"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "先ほどの写真ですが、今朝撮られたものではありません"
        },
        {
          "speaker": "soichiro",
          "text": "どういうことですか？"
        },
        {
          "speaker": "shichijo",
          "text": "ここに写っている足場と看板は、どちらも約1年前のものです"
        },
        {
          "speaker": "soichiro",
          "text": "そんな……。では、誰がこんなものを……"
        },
        {
          "speaker": "shichijo",
          "text": "それはまだ分かりません"
        }
      ],
      "target": "soichiro",
      "evidence": "c4CastleComparison"
    },
    {
      "id": "show_nail",
      "where": "KIRYU",
      "command": "show",
      "label": "ネイル飾りの比較画像",
      "requires": [
        "E04"
      ],
      "flags": [
        "SHOW_NAIL"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "これをご覧ください"
        },
        {
          "speaker": "soichiro",
          "text": "これは？"
        },
        {
          "speaker": "shichijo",
          "text": "近江八幡の駐車場で見つけたものです。紗月さんの爪に付いていた飾りとよく似ています"
        },
        {
          "speaker": "soichiro",
          "text": "紗月の……"
        },
        {
          "speaker": "shichijo",
          "text": "近くには血痕も残っていました"
        },
        {
          "speaker": "soichiro",
          "text": "まさか……紗月に何かあったんですか？"
        },
        {
          "speaker": "shichijo",
          "text": "その可能性もあります"
        }
      ],
      "target": "soichiro",
      "evidence": "c4NailComparison"
    },
    {
      "id": "saya_plan",
      "where": "KIRYU",
      "command": "ask",
      "label": "以前隠していたものについて",
      "requires": [
        "SAYA_PLAN_AVAILABLE"
      ],
      "flags": [
        "SAYA_PLAN"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "以前、何かを隠されていましたね"
        },
        {
          "speaker": "saya",
          "text": "……"
        },
        {
          "speaker": "shichijo",
          "text": "話していただけませんか"
        },
        {
          "speaker": "saya",
          "text": "……実は、私、ここを辞めようと思っているんです"
        },
        {
          "speaker": "shichijo",
          "text": "桐生屋を？"
        },
        {
          "speaker": "saya",
          "text": "ええ。自分で店を持ちたいと思っていまして"
        }
      ],
      "target": "saya"
    },
    {
      "id": "saya_material",
      "where": "KIRYU",
      "command": "ask",
      "label": "隠していた資料について",
      "requires": [
        "SAYA_PLAN"
      ],
      "flags": [
        "SAYA_MATERIAL"
      ],
      "lines": [
        {
          "speaker": "saya",
          "text": "以前の意匠資料を写したものです。まだ宗一郎さんには話していないので……"
        }
      ],
      "target": "saya"
    },
    {
      "id": "saya_kiln",
      "where": "KIRYU",
      "command": "ask",
      "label": "独立について",
      "requires": [
        "SAYA_PLAN",
        "SAYA_MATERIAL"
      ],
      "flags": [
        "SAYA_SHIGARAKI"
      ],
      "lines": [
        {
          "speaker": "saya",
          "text": "信楽の窯元に、いろいろ相談しているんです"
        },
        {
          "speaker": "shichijo",
          "text": "その窯元を教えていただけますか"
        },
        {
          "speaker": "saya",
          "text": "構いませんけど……"
        }
      ],
      "target": "saya"
    },
    {
      "id": "potter_relation",
      "where": "WORKSHOP",
      "command": "ask",
      "label": "沙耶について",
      "requires": [],
      "flags": [
        "POTTER_RELATION"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "どのようなご関係ですか"
        },
        {
          "speaker": "c4Potter",
          "text": "自分のお店を持ちたいそうでね。うちの陶器を扱いたいという話で"
        }
      ],
      "target": "c4Potter"
    },
    {
      "id": "potter_plan",
      "where": "WORKSHOP",
      "command": "ask",
      "label": "独立について",
      "requires": [],
      "flags": [
        "POTTER_PLAN"
      ],
      "lines": [
        {
          "speaker": "c4Potter",
          "text": "こんなものを持ってこられてね。いくつか試作品を作っているんですよ"
        }
      ],
      "target": "c4Potter"
    },
    {
      "id": "potter_design",
      "where": "WORKSHOP",
      "command": "search",
      "label": "意匠資料",
      "requires": [
        "POTTER_PLAN"
      ],
      "flags": [
        "POTTER_DESIGN"
      ],
      "lines": [
        {
          "narrator": "桐生屋の古い意匠を写した資料だ。手書きの書き込みがいくつかある。"
        }
      ],
      "image": "design.svg"
    },
    {
      "id": "potter_sample",
      "where": "WORKSHOP",
      "command": "search",
      "label": "試作品",
      "requires": [
        "POTTER_PLAN"
      ],
      "flags": [
        "POTTER_SAMPLE"
      ],
      "lines": [
        {
          "narrator": "意匠資料に描かれた模様を取り入れた陶器が並んでいる。"
        }
      ],
      "image": "sample.webp"
    },
    {
      "id": "potter_time1",
      "where": "WORKSHOP",
      "command": "ask",
      "label": "昨日のこと",
      "requires": [],
      "flags": [
        "POTTER_TIME1"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "昨日も沙耶さんはこちらへ？"
        },
        {
          "speaker": "c4Potter",
          "text": "ええ。夕方から夜まで、ずっと打ち合わせをしていましたよ"
        },
        {
          "speaker": "shichijo",
          "text": "ずっとこちらに？"
        },
        {
          "speaker": "c4Potter",
          "text": "ええ。話が長くなりましてね。ほかの職人も一緒でしたよ"
        }
      ],
      "target": "c4Potter"
    },
    {
      "id": "potter_time2",
      "where": "WORKSHOP",
      "command": "ask",
      "label": "昨日の打ち合わせについて",
      "requires": [
        "POTTER_TIME1"
      ],
      "flags": [
        "POTTER_TIME2"
      ],
      "lines": [
        {
          "speaker": "c4Potter2",
          "text": "沙耶さんですか。ええ、私も昨日の打ち合わせに参加していましたよ。夕方から夜までずっと一緒でしたよ"
        }
      ],
      "target": "c4Potter2"
    },
    {
      "id": "saya_clear",
      "where": "KIRYU",
      "command": "ask",
      "label": "信楽の窯元について",
      "requires": [
        "SHIGARAKI_DONE"
      ],
      "flags": [
        "SAYA_CLEAR"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "信楽に行ってきました。試作品も見せていただきましたよ"
        },
        {
          "speaker": "saya",
          "text": "そうですか……。まだ誰にも話していなかったんです。黙っていてすみません"
        },
        {
          "speaker": "shichijo",
          "text": "いえ、事情は分かりました"
        }
      ],
      "target": "saya"
    },
    {
      "id": "saya_memory",
      "where": "KIRYU",
      "command": "ask",
      "label": "紗月について",
      "requires": [
        "SAYA_CLEAR"
      ],
      "flags": [
        "SAYA_MEMORY"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "紗月さんがよく行かれていた場所に、心当たりはありませんか"
        },
        {
          "speaker": "saya",
          "text": "そうですね……。お母様との思い出の場所を、時々訪ねておられたようですけど"
        }
      ],
      "target": "saya"
    },
    {
      "id": "saya_naomi",
      "where": "KIRYU",
      "command": "ask",
      "label": "直美について",
      "requires": [
        "SAYA_MEMORY"
      ],
      "flags": [
        "MOR_VILLA_SAYA"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "お母様との思い出の場所というのは？"
        },
        {
          "speaker": "saya",
          "text": "守山の湖岸に別荘があるんです。直美様はあそこがお好きだったそうです"
        },
        {
          "speaker": "shichijo",
          "text": "守山ですか"
        },
        {
          "speaker": "saya",
          "text": "詳しい場所は宗一郎様にお聞きになった方がよいと思います"
        }
      ],
      "target": "saya"
    },
    {
      "id": "villa_brothers",
      "where": "KIRYU",
      "command": "ask",
      "label": "守山の別荘について",
      "requires": [
        "MOR_VILLA_SAYA"
      ],
      "flags": [
        "VILLA_BROTHERS"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "守山に別荘をお持ちだそうですね"
        },
        {
          "speaker": "soichiro",
          "text": "ええ。湖岸のマンションの一室です"
        },
        {
          "speaker": "shichijo",
          "text": "最近も利用されているんですか"
        },
        {
          "speaker": "soichiro",
          "text": "いいえ。妻が亡くなってからは、ほとんど使っていません"
        },
        {
          "speaker": "shichijo",
          "text": "ほかに利用される方はいらっしゃいますか"
        },
        {
          "speaker": "soichiro",
          "text": "家族なら使えますよ。宗次郎も鍵を持っています"
        }
      ],
      "target": "soichiro"
    },
    {
      "id": "villa_address",
      "where": "KIRYU",
      "command": "ask",
      "label": "別荘の場所について",
      "requires": [
        "VILLA_BROTHERS"
      ],
      "flags": [
        "VILLA_ADDRESS"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "場所を教えていただけますか"
        },
        {
          "speaker": "soichiro",
          "text": "ええ、もちろん……"
        },
        {
          "narrator": "宗一郎からマンションの所在地を教えてもらった。"
        }
      ],
      "target": "soichiro"
    },
    {
      "id": "lake_car",
      "where": "LAKE",
      "command": "ask",
      "label": "この辺りについて",
      "requires": [],
      "flags": [
        "MOR_CAR_INITIAL"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "この辺りは、マンションが多いんですね"
        },
        {
          "speaker": "c4Lakeside",
          "text": "ええ。湖沿いに何棟か建っていますよ"
        }
      ],
      "target": "c4Lakeside",
      "notFlags": [
        "MANAGER_FIRST"
      ]
    },
    {
      "id": "lake_dest",
      "where": "LAKE",
      "command": "ask",
      "label": "マンションと車について",
      "requires": [
        "MOR_CAR_INITIAL",
        "MANAGER_FIRST"
      ],
      "flags": [
        "MOR_CAR_DEST"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "この辺りで、左の後ろに擦り傷のある灰色のセダンを見かけませんでしたか"
        },
        {
          "speaker": "c4Lakeside",
          "text": "ああ、そういえば昨日、そんな車を見ましたよ"
        },
        {
          "speaker": "shichijo",
          "text": "どこに止まったか、分かりますか"
        },
        {
          "speaker": "c4Lakeside",
          "text": "止まったところまでは見ていません。ただ、あちらへ曲がっていきました"
        },
        {
          "speaker": "shichijo",
          "text": "車が行った方向には、あのマンションしかないんですか"
        },
        {
          "speaker": "c4Lakeside",
          "text": "ええ。この先は、あのマンションの駐車場です"
        },
        {
          "speaker": "shichijo",
          "text": "ありがとうございます"
        }
      ],
      "target": "c4Lakeside"
    },
    {
      "id": "mansion_view",
      "where": "MANSION",
      "command": "look",
      "label": "建物",
      "requires": [],
      "flags": [
        "MANSION_VIEW"
      ],
      "lines": [
        {
          "narrator": "湖岸の近くに建つリゾートマンションだ。"
        }
      ]
    },
    {
      "id": "mansion_park",
      "where": "PARKING",
      "command": "search",
      "label": "駐車場",
      "requires": [],
      "flags": [
        "MANSION_PARK"
      ],
      "lines": [
        {
          "narrator": "数台の車が止まっている。左後方に擦り傷のある灰色のセダンは見当たらない。"
        }
      ]
    },
    {
      "id": "manager_first",
      "where": "ENTRANCE",
      "command": "ask",
      "label": "桐生家の部屋について",
      "requires": [],
      "flags": [
        "MANAGER_FIRST"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "桐生家のお部屋は、最近使われていますか"
        },
        {
          "speaker": "c4Manager",
          "text": "すぐには分かりませんので、少し調べさせてくださいね"
        }
      ],
      "target": "c4Manager",
      "notFlags": [
        "MANAGER_FIRST"
      ]
    },
    {
      "id": "manager_final",
      "where": "ENTRANCE",
      "command": "ask",
      "label": "桐生家の部屋について",
      "requires": [
        "QUIZ_DONE",
        "INTRO_DONE",
        "KIRYU_INTRO_DONE",
        "E01",
        "E02",
        "E03",
        "E04",
        "HIKONE_SCAR",
        "REHIRE",
        "SHIGARAKI_DONE",
        "SAYA_CLEAR",
        "VILLA_ADDRESS",
        "VILLA_BROTHERS",
        "MOR_CAR_DEST",
        "MANSION_PARK",
        "MANAGER_FIRST"
      ],
      "flags": [
        "MANAGER_CAR",
        "MANAGER_FINAL"
      ],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "桐生家のお部屋について、何か分かりましたか"
        },
        {
          "speaker": "c4Manager",
          "text": "調べてみると、最近使われていました"
        },
        {
          "speaker": "c4Manager",
          "text": "長いこと使われていなかったお部屋なんですがね……"
        }
      ],
      "target": "c4Manager",
      "ending": true
    },
    {
      "id": "talk_PORT_c4Fisher",
      "where": "PORT",
      "command": "talk",
      "label": "釣り人",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "speaker": "c4Fisher",
          "text": "今日は風も穏やかですね。"
        }
      ],
      "target": "c4Fisher",
      "notFlags": []
    },
    {
      "id": "look_PORT",
      "where": "PORT",
      "command": "look",
      "label": "周囲",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "運航を休止している乗船場の向こうに、静かな湖面が広がっている。岸壁には数人の釣り人がいる。"
        }
      ]
    },
    {
      "id": "talk_KIRYU_soichiro",
      "where": "KIRYU",
      "command": "talk",
      "label": "宗一郎",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "speaker": "soichiro",
          "text": "何か分かりましたか。"
        }
      ],
      "target": "soichiro",
      "notFlags": []
    },
    {
      "id": "talk_KIRYU_sojiro",
      "where": "KIRYU",
      "command": "talk",
      "label": "宗次郎",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "speaker": "sojiro",
          "text": "何でしょう。"
        }
      ],
      "target": "sojiro",
      "notFlags": [
        "KIRYU_INTRO_DONE"
      ]
    },
    {
      "id": "talk_KIRYU_saya",
      "where": "KIRYU",
      "command": "talk",
      "label": "沙耶",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "speaker": "saya",
          "text": "はい。何でしょうか。"
        }
      ],
      "target": "saya",
      "notFlags": []
    },
    {
      "id": "look_KIRYU",
      "where": "KIRYU",
      "command": "look",
      "label": "店内",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "焼き物や資料が並ぶ、静かな桐生屋の店内。"
        }
      ]
    },
    {
      "id": "talk_CASTLE_c4Guide",
      "where": "CASTLE",
      "command": "talk",
      "label": "案内係",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "speaker": "c4Guide",
          "text": "こんにちは。"
        }
      ],
      "target": "c4Guide",
      "notFlags": []
    },
    {
      "id": "look_CASTLE",
      "where": "CASTLE",
      "command": "look",
      "label": "周囲",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "石垣の上に天守が見える。"
        }
      ]
    },
    {
      "id": "talk_TOURIST_c4Clerk",
      "where": "TOURIST",
      "command": "talk",
      "label": "職員",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "speaker": "c4Clerk",
          "text": "いらっしゃいませ。"
        }
      ],
      "target": "c4Clerk",
      "notFlags": []
    },
    {
      "id": "look_TOURIST",
      "where": "TOURIST",
      "command": "look",
      "label": "館内",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "観光資料が棚に並び、窓辺に案内カウンターがある。"
        }
      ]
    },
    {
      "id": "talk_PARK_c4Walker",
      "where": "PARK",
      "command": "talk",
      "label": "散歩中の人",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "speaker": "c4Walker",
          "text": "こんにちは。"
        }
      ],
      "target": "c4Walker",
      "notFlags": []
    },
    {
      "id": "look_PARK",
      "where": "PARK",
      "command": "look",
      "label": "駐車場",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "石段の傍らの駐車場には、数台の車が止まっている。"
        }
      ]
    },
    {
      "id": "look_KILN",
      "where": "KILN",
      "command": "look",
      "label": "外観",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "窯元の建物の奥に、作業場がある。"
        }
      ]
    },
    {
      "id": "talk_WORKSHOP_c4Potter",
      "where": "WORKSHOP",
      "command": "talk",
      "label": "職人",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "speaker": "shichijo",
          "text": "桐生屋の沙耶さんをご存じですか"
        },
        {
          "speaker": "c4Potter",
          "text": "ああ、沙耶さん。何度かこちらに来られてますよ。"
        }
      ],
      "target": "c4Potter",
      "notFlags": []
    },
    {
      "id": "talk_WORKSHOP_c4Potter2",
      "where": "WORKSHOP",
      "command": "talk",
      "label": "別の職人",
      "requires": [
        "POTTER_TIME1"
      ],
      "flags": [],
      "lines": [
        {
          "speaker": "c4Potter2",
          "text": "打ち合わせのことでしたら、お話しできますよ。"
        }
      ],
      "target": "c4Potter2",
      "notFlags": []
    },
    {
      "id": "look_WORKSHOP",
      "where": "WORKSHOP",
      "command": "look",
      "label": "作業場",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "棚にさまざまな陶器が並び、奥には作業台がある。"
        }
      ]
    },
    {
      "id": "talk_LAKE_c4Lakeside",
      "where": "LAKE",
      "command": "talk",
      "label": "湖岸の人",
      "requires": [],
      "flags": [
        "MOR_CAR_INITIAL"
      ],
      "lines": [
        {
          "speaker": "c4Lakeside",
          "text": "こんにちは。"
        }
      ],
      "target": "c4Lakeside",
      "notFlags": []
    },
    {
      "id": "look_LAKE",
      "where": "LAKE",
      "command": "look",
      "label": "琵琶湖",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "琵琶湖の向こうに比良の山々が見える。"
        }
      ]
    },
    {
      "id": "look_MANSION",
      "where": "MANSION",
      "command": "look",
      "label": "あたりを見る",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "湖岸に面したマンションの前には、駐車場がある。"
        }
      ]
    },
    {
      "id": "look_PARKING",
      "where": "PARKING",
      "command": "look",
      "label": "駐車場",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "建物の前に、区画線の引かれた駐車場がある。"
        }
      ]
    },
    {
      "id": "talk_ENTRANCE_c4Manager",
      "where": "ENTRANCE",
      "command": "talk",
      "label": "管理人",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "speaker": "c4Manager",
          "text": "こんにちは。何かご用でしょうか。"
        },
        {
          "speaker": "shichijo",
          "text": "七条と申します。桐生さんのご家族についてお尋ねしたいのですが"
        }
      ],
      "target": "c4Manager",
      "notFlags": []
    },
    {
      "id": "look_ENTRANCE",
      "where": "ENTRANCE",
      "command": "look",
      "label": "エントランス",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "共用玄関の奥に管理人室がある。"
        }
      ]
    },
    {
      "id": "lake_pier",
      "where": "LAKE",
      "command": "look",
      "label": "船着き場",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "船着き場への通路には柵が設けられている。"
        }
      ]
    },
    {
      "id": "lake_around",
      "where": "LAKE",
      "command": "look",
      "label": "周囲",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "湖岸の近くにリゾートマンションが建っている。"
        }
      ]
    },
    {
      "id": "mansion_parking_view",
      "where": "MANSION",
      "command": "look",
      "label": "駐車場",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "区画線に沿って、数台の車が止まっている。"
        }
      ]
    },
    {
      "id": "observation_PORT_船着き場",
      "where": "PORT",
      "command": "look",
      "label": "船着き場",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "乗船場の扉は閉まり、船は停まっていない。"
        }
      ],
      "notFlags": []
    },
    {
      "id": "observation_CASTLE_天守",
      "where": "CASTLE",
      "command": "look",
      "label": "天守",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "白壁の天守が、石垣の上にそびえている。"
        }
      ],
      "notFlags": []
    },
    {
      "id": "observation_TOURIST_資料棚",
      "where": "TOURIST",
      "command": "look",
      "label": "資料棚",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "街の地図や、観光案内の冊子が並んでいる。"
        }
      ],
      "notFlags": []
    },
    {
      "id": "observation_PARK_周囲",
      "where": "PARK",
      "command": "look",
      "label": "周囲",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "駐車場の脇から、石段が上へ続いている。"
        }
      ],
      "notFlags": []
    },
    {
      "id": "observation_WORKSHOP_陶器",
      "where": "WORKSHOP",
      "command": "look",
      "label": "陶器",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "皿や鉢、花器が棚に並んでいる。"
        }
      ],
      "notFlags": []
    },
    {
      "id": "observation_KIRYU_宗一郎",
      "where": "KIRYU",
      "command": "look",
      "label": "宗一郎",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "宗一郎は店の奥に立っている。"
        }
      ],
      "notFlags": []
    },
    {
      "id": "observation_KIRYU_宗次郎",
      "where": "KIRYU",
      "command": "look",
      "label": "宗次郎",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "宗次郎は宗一郎の隣にいる。"
        }
      ],
      "notFlags": [
        "KIRYU_INTRO_DONE"
      ]
    },
    {
      "id": "observation_KIRYU_沙耶",
      "where": "KIRYU",
      "command": "look",
      "label": "沙耶",
      "requires": [],
      "flags": [],
      "lines": [
        {
          "narrator": "沙耶は作業台の傍らにいる。"
        }
      ],
      "notFlags": []
    },
    {
      "id": "manager_pending",
      "where": "ENTRANCE",
      "command": "ask",
      "label": "桐生家の部屋について",
      "requires": [
        "MANAGER_FIRST"
      ],
      "notFlags": [
        "MANSION_PARK"
      ],
      "flags": [],
      "target": "c4Manager",
      "lines": [
        {
          "speaker": "shichijo",
          "text": "桐生家のお部屋のことは、分かりましたか"
        },
        {
          "speaker": "c4Manager",
          "text": "ただいま確認しています。もう少しお待ちくださいね"
        }
      ]
    }
  ],
  "final": [
    "QUIZ_DONE",
    "INTRO_DONE",
    "KIRYU_INTRO_DONE",
    "E01",
    "E02",
    "E03",
    "E04",
    "HIKONE_SCAR",
    "REHIRE",
    "SHIGARAKI_DONE",
    "SAYA_CLEAR",
    "VILLA_ADDRESS",
    "VILLA_BROTHERS",
    "MOR_CAR_DEST",
    "MANSION_PARK",
    "MANAGER_FIRST"
  ]
};
