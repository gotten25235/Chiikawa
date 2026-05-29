window.LEARNING_IMAGE_OVERRIDES = {
    "anoko": "https://static.wikia.nocookie.net/chiikawa/images/b/ba/Anoko1.png/revision/latest?cb=20240924053550",
    "black-shooting-star": "https://static.wikia.nocookie.net/chiikawa/images/4/48/Shooting_star.jpg/revision/latest?cb=20250711023741",
    "body-swap-hint": "https://static.wikia.nocookie.net/chiikawa/images/a/a0/Momonga.png/revision/latest?cb=20240921205329",
    "certification-growth": "https://static.wikia.nocookie.net/chiikawa/images/c/cb/Chiikawa_license.jpg/revision/latest?cb=20250714093848",
    "chiikawa": "https://static.wikia.nocookie.net/chiikawa/images/2/2c/AdorableCutieChiikawa.png/revision/latest?cb=20240709065538",
    "deka-tsuyo": "https://static.wikia.nocookie.net/chiikawa/images/f/f3/Dekatsuyo.jpg/revision/latest?cb=20250706040726",
    "food-moments": "https://static.wikia.nocookie.net/chiikawa/images/3/37/Chiikawa_ramenbuta.jpg/revision/latest?cb=20250728005314",
    "hachiware": "https://static.wikia.nocookie.net/chiikawa/images/6/61/SweetBabyHachiware2.png/revision/latest?cb=20260214172321",
    "kabutomushi": "https://static.wikia.nocookie.net/chiikawa/images/7/7b/Chiikabu.jpeg/revision/latest?cb=20250704030313",
    "kabutomushi-arc": "https://static.wikia.nocookie.net/chiikawa/images/7/7b/Chiikabu.jpeg/revision/latest?cb=20250704030313",
    "kani-furuhonya": "https://static.wikia.nocookie.net/chiikawa/images/7/76/Kani-removebg-preview_%281%29.png/revision/latest?cb=20260512101702",
    "kurimanju": "https://static.wikia.nocookie.net/chiikawa/images/9/93/TastyKurimanju.png/revision/latest?cb=20240709071623",
    "labor-armor": "https://static.wikia.nocookie.net/chiikawa/images/7/7e/TheLaborYoroiSan.png/revision/latest?cb=20240709071623",
    "labor-system": "https://static.wikia.nocookie.net/chiikawa/images/7/7e/TheLaborYoroiSan.png/revision/latest?cb=20240709071623",
    "momonga": "https://static.wikia.nocookie.net/chiikawa/images/a/a0/Momonga.png/revision/latest?cb=20240921205329",
    "pajama-parties": "https://static.wikia.nocookie.net/chiikawa/images/6/66/Pajama_Party.png/revision/latest?cb=20240925000106",
    "pochette-armor": "https://static.wikia.nocookie.net/chiikawa/images/7/7e/TheLaborYoroiSan.png/revision/latest?cb=20240709071623",
    "rakko": "https://static.wikia.nocookie.net/chiikawa/images/6/63/FightOnRakko.png/revision/latest?cb=20240709071629",
    "ramen-armor": "https://static.wikia.nocookie.net/chiikawa/images/2/2e/OneRamenYoroiSan.png/revision/latest?cb=20240709071623",
    "rou-ramen": "https://static.wikia.nocookie.net/chiikawa/images/2/2e/OneRamenYoroiSan.png/revision/latest?cb=20240709071623",
    "shisa": "https://static.wikia.nocookie.net/chiikawa/images/1/12/RamenPleaseShisa.png/revision/latest?cb=20240709071629",
    "siren-island": "https://static.wikia.nocookie.net/chiikawa/images/3/35/Crying_chiikawa.jpeg/revision/latest?cb=20250704025622",
    "subjugation": "https://static.wikia.nocookie.net/chiikawa/images/6/63/FightOnRakko.png/revision/latest?cb=20240709071629",
    "usagi": "https://static.wikia.nocookie.net/chiikawa/images/4/43/YahaUsagi.png/revision/latest?cb=20240709065537",
    "weeding-exam": "https://static.wikia.nocookie.net/chiikawa/images/c/cb/Chiikawa_license.jpg/revision/latest?cb=20250714093848"
};

(function applyLearningImages() {
    const apply = items => {
        if (!Array.isArray(items)) return;
        items.forEach(item => {
            const imageUrl = window.LEARNING_IMAGE_OVERRIDES[item.id];
            if (imageUrl) item.imageUrl = imageUrl;
        });
    };
    if (window.LEARNING_PROJECT) apply(window.LEARNING_PROJECT.items);
    apply(window.SHOE_DB);
})();
