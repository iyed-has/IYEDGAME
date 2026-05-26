const rounds = [
    {
  name: "كرة القدم",
  items: [
    "https://i.pinimg.com/736x/b0/70/03/b070032ec89029b3de63fd6b4a5b100d.jpg",
    "https://i.pinimg.com/736x/bc/bb/ed/bcbbed4a0ceeefea2a5e99794916e1cd.jpg",
    "https://i.pinimg.com/736x/f1/b8/7a/f1b87ad5bf83ec545ef2aa526a701c0d.jpg",
    "https://i.pinimg.com/736x/67/65/8b/67658b5e04207df3f420ad993fdd4c6e.jpg",
    "https://i.pinimg.com/736x/6a/89/c7/6a89c778dfb64fec63eca66afe06f7a9.jpg",
    "https://i.pinimg.com/736x/f3/4b/2e/f34b2ef2db96872d101123820d37b844.jpg",
    "https://i.pinimg.com/1200x/01/f6/dc/01f6dc6e0a35ef3f359a7394191ad3e9.jpg",
    "https://i.pinimg.com/1200x/55/a8/49/55a8491989c885cc9faa99aec7cdafed.jpg",
    "https://i.pinimg.com/736x/41/67/2a/41672a49eae4ee21e4c1f0de9e855fcb.jpg",
    "https://i.pinimg.com/736x/f6/c3/67/f6c3674d8f7fad76920ed10d6c3d85a2.jpg",
    "https://i.pinimg.com/736x/ab/37/6c/ab376c9387518725b06ed2d156570794.jpg",
    "https://i.pinimg.com/736x/13/ea/0f/13ea0f58201876b7f59a1dd40d0fd02c.jpg",
    "https://i.pinimg.com/736x/fd/12/8e/fd128ec9fcd389802dc620da58bb0932.jpg",
    "https://i.pinimg.com/736x/a6/67/48/a66748f37ecefedc0083d60e401085a7.jpg",
    "https://i.pinimg.com/736x/c2/01/af/c201af145c4b861435fa0ba2edd17b4d.jpg",
    "https://i.pinimg.com/1200x/4b/23/a7/4b23a715242a89405ded869698dac84f.jpg",
    "https://i.pinimg.com/736x/c5/ca/f6/c5caf68fc1be958fe198c984b20667b3.jpg",
    "https://i.pinimg.com/736x/b4/8d/73/b48d73db67701ed597d1013bfdad4a30.jpg",
    "https://i.pinimg.com/736x/5b/de/d0/5bded0fcbfbb3f3932e7461f52ccabbd.jpg",
    "https://i.pinimg.com/1200x/c1/5f/08/c15f08d4056322f01d4304bad0d738d5.jpg",
    "https://i.pinimg.com/1200x/49/3a/6f/493a6f95e8775dc87dbae7787604623f.jpg",
    "https://i.pinimg.com/736x/d6/ea/d6/d6ead695a3097b698df2eb38cf4640e7.jpg",
    "https://i.pinimg.com/1200x/96/de/bf/96debfed52a211fbdf6cf9e2ef861ecc.jpg",
    "https://i.pinimg.com/736x/9a/89/27/9a8927c4cc1996f3ac57797416a9c129.jpg",
    "https://i.pinimg.com/736x/f4/e5/bb/f4e5bb181c3f2481ba5902d55577eb7a.jpg",
    "https://i.pinimg.com/1200x/2f/d4/9f/2fd49fdae6ec5fc7ae65d18251f3b439.jpg",
    "https://i.pinimg.com/1200x/a3/63/58/a3635889832a9ee1c54d7322787b7d83.jpg",
    "https://i.pinimg.com/736x/ec/82/72/ec8272b3fbae89645109b291aea3dcfb.jpg",
    "https://i.pinimg.com/736x/76/f3/1a/76f31ac1ff0cb8765d1fb5382d7d8f64.jpg",
    "https://i.pinimg.com/1200x/41/a5/1b/41a51b4ab423bf46e59ab371a93c7855.jpg",
    "https://i.pinimg.com/1200x/e7/e8/5c/e7e85c7c3f8f3506a24578875096e202.jpg",
    "https://i.pinimg.com/736x/df/9b/a6/df9ba6d38740e96764000f35282d8307.jpg",
    "https://i.pinimg.com/1200x/e0/27/48/e02748a7176baf1d0655b824a016b8d3.jpg",
    "https://i.pinimg.com/1200x/ea/a9/fa/eaa9faf6d826ab4cc1d0b8f72c7e51af.jpg",
    "https://i.pinimg.com/736x/7f/9d/bb/7f9dbb8827d876e6df86cd27d74434d4.jpg",
    "https://i.pinimg.com/736x/31/cb/e4/31cbe4874248949a9db850eb02b9b472.jpg",
    "https://i.pinimg.com/736x/0c/02/6f/0c026f68d1d6a142d107d62836c96e73.jpg",
    "https://i.pinimg.com/1200x/15/1d/86/151d8662ac2e79034976a43f9d4eae94.jpg",
  ]
}, 
    {
  name: "الألعاب الإلكترونية",
  items: [
    "https://i.pinimg.com/736x/f5/d8/37/f5d837f70cf9a502245348efb3d48773.jpg",
    "https://i.pinimg.com/1200x/24/58/59/245859a54d4d2a11c7f60bbe7bb8a70b.jpg",
    "https://i.pinimg.com/1200x/e9/2b/6e/e92b6e07ccd713ab9e4df880dbf260b8.jpg",
    "https://i.pinimg.com/1200x/1e/06/5c/1e065cb0cfb8e593a221589d1ed7f315.jpg",
    "https://i.pinimg.com/1200x/b7/9b/a2/b79ba2b4db867cbe227713ed8f04daee.jpg",
    "https://i.pinimg.com/736x/62/a3/ee/62a3ee452f0371e42f75d7e05faf2aa0.jpg",
    "https://i.pinimg.com/736x/18/c1/24/18c12416dfdbd1b0b247fd393463296d.jpg",
    "https://i.pinimg.com/736x/61/ee/fd/61eefd0a7247b7330abed0ee5d617f58.jpg",
    "https://i.pinimg.com/736x/60/5d/90/605d908f4fe0228c416bf3107c392ba2.jpg",
    "https://i.pinimg.com/736x/9a/90/8b/9a908b81377eb31a672bc01448bf19b0.jpg",
    "https://i.pinimg.com/736x/e7/2c/5d/e72c5d86e8e570c9a5bd1d6ad725a271.jpg",
    "https://i.pinimg.com/1200x/94/64/6a/94646abece675be28d75439327f4f5ec.jpg",
    "https://i.pinimg.com/736x/a3/1b/f3/a31bf365d2f2a9471e7c6e303f80d013.jpg",
    "https://i.pinimg.com/736x/7e/71/26/7e7126577dd74f8c796a8cc4506a0b1d.jpg",
    "https://i.pinimg.com/736x/d1/5b/55/d15b5529a36862b7247ad791af1b8ae6.jpg",
    "https://i.pinimg.com/736x/6d/68/91/6d68914b25272af09cd89a150117bc50.jpg",
    "https://i.pinimg.com/736x/0e/4d/da/0e4ddaefbe8fab280b8c0cb901baed99.jpg",
    "https://i.pinimg.com/1200x/2f/a2/2f/2fa22f0ac63825a011e564548880ec76.jpg",
    "https://i.pinimg.com/736x/19/14/6f/19146f432a791186b9ca7ecf825b4a1d.jpg",
    "https://i.pinimg.com/1200x/75/e9/cc/75e9ccd1e25518fa2c6f8fa98c45a4f3.jpg",
    "https://i.pinimg.com/736x/f5/a0/51/f5a0512d3d2ec73174dc634083867060.jpg",
    "https://i.pinimg.com/736x/1d/b3/00/1db3008ee4c31b65842c9704c8348baa.jpg",
    "https://i.pinimg.com/736x/8f/6c/1e/8f6c1e1a194314cf7871a9f96cebb67d.jpg",
    "https://i.pinimg.com/736x/0d/04/8e/0d048e99781ccbca0b465e42d4ef664b.jpg",
    "https://i.pinimg.com/736x/11/c4/6d/11c46d842021b3f36d0482b702603723.jpg",
    "https://i.pinimg.com/736x/74/79/8b/74798b82e4e8b085eefd60c375f039e0.jpg",
    "https://i.pinimg.com/1200x/9d/e1/0a/9de10af30ffe2af573f0718386f41f4e.jpg",
    "https://i.pinimg.com/736x/5c/95/c3/5c95c35ce191a78b4564c3caf49720e1.jpg",
    "https://i.pinimg.com/1200x/24/58/59/245859a54d4d2a11c7f60bbe7bb8a70b.jpg",
    "https://i.pinimg.com/736x/31/b1/9c/31b19cca14cac6914913355d4f411810.jpg",
    "https://i.pinimg.com/736x/08/6c/8c/086c8c58f359aa1d001d0aa99fad3a09.jpg"
  ]
},
{
  name: "دول",
  items: [
    "https://i.pinimg.com/1200x/d1/c8/fc/d1c8fc0e85f74132a736edc7c7fbd9a7.jpg",
    "https://i.pinimg.com/1200x/1d/93/a6/1d93a6f366f0da6265ced4697b9faff4.jpg",
    "https://i.pinimg.com/1200x/75/7a/cc/757accd14a9244277292bf291c2a1816.jpg",
    "https://i.pinimg.com/1200x/37/f4/89/37f4896a66ad6e15d31ba8936dd1de36.jpg",
    "https://i.pinimg.com/1200x/4a/30/32/4a3032d64168fd4776fa882d5519729f.jpg",
    "https://i.pinimg.com/1200x/5d/24/d9/5d24d9e1cae8c4e622607d2e5ddd20cd.jpg",
    "https://i.pinimg.com/1200x/f1/3e/87/f13e8762bb95f45c267fb1d1a0bf982e.jpg",
    "https://i.pinimg.com/1200x/d5/92/19/d5921909f3cebec788f268dbb56b2391.jpg",
    "https://i.pinimg.com/1200x/ce/76/95/ce769553b69538223a7aaad056e27425.jpg",
    "https://i.pinimg.com/736x/b1/19/e2/b119e23c320733e4c992dbc0ffc23966.jpg",
    "https://i.pinimg.com/736x/3a/fc/c6/3afcc662726b9603b83e4a158a0239ec.jpg",
    "https://i.pinimg.com/736x/c6/a0/b8/c6a0b86710d095006acb94de753788f9.jpg",
    "https://i.pinimg.com/736x/ef/bd/50/efbd5049f6f68faadf3e03ae8cd4584d.jpg",
    "https://i.pinimg.com/736x/c7/71/8b/c7718b85a9cdc0a129172630546c93f7.jpg",
    "https://i.pinimg.com/736x/05/76/58/057658b6b31041eb9a12fa9c0e99c86d.jpg",
    "https://i.pinimg.com/736x/a2/0f/a8/a20fa88e52091577d9a08f7e3a13be41.jpg",
    "https://i.pinimg.com/736x/ad/38/e6/ad38e62ff27be3afec751b1801666a01.jpg",
    "https://i.pinimg.com/736x/93/ba/d2/93bad220240d9f714c7f98f78a8e757e.jpg",
    "https://i.pinimg.com/736x/59/0b/69/590b690aa218c07c6dc7008e51085ea2.jpg",
    "https://i.pinimg.com/736x/96/4c/1c/964c1cc0e487d0a46a354039af4b9800.jpg",
    "https://i.pinimg.com/736x/b3/bf/e4/b3bfe43e553fa32c7b9e3c33087249ee.jpg",
    "https://i.pinimg.com/736x/78/3d/53/783d53102b24abe31c73f009165e8baa.jpg",
    "https://i.pinimg.com/736x/44/17/2f/44172fe4c4588cf5db0bd82a7d6d7277.jpg",
    "https://i.pinimg.com/1200x/b8/d8/d3/b8d8d3b25f07c23899d4138ced1df9ce.jpg"
  ]
},
{
  name: "عشوائية",
  items: [
    "https://i.pinimg.com/1200x/16/e6/ed/16e6ede47c2bdfe3f7b94ea47b84cfb8.jpg",
    "https://i.pinimg.com/736x/56/14/e8/5614e85a6ddc9deb0c4ebf13151353c4.jpg",
    "https://i.pinimg.com/736x/c8/74/a3/c874a30454320afa32c343092f1442a2.jpg",
    "https://i.pinimg.com/736x/52/55/cd/5255cd8633e504a73d22649881d46126.jpg",
    "https://i.pinimg.com/736x/39/6a/da/396adac23c4c5d546cffccf9397f2af9.jpg",
    "https://i.pinimg.com/736x/3e/68/ae/3e68aee49f88fae15f1ebf17e6ae641f.jpg",
    "https://i.pinimg.com/1200x/b3/37/56/b33756f544d1dc1e1cd59eb8d47b1c70.jpg",
    "https://i.pinimg.com/736x/d2/b8/fa/d2b8fa597f935229c464f218fa27f4a0.jpg",
    "https://i.pinimg.com/736x/fc/ce/2e/fcce2e4ed4563020947ff8841876be57.jpg",
    "https://i.pinimg.com/736x/96/1b/e8/961be8c6b6035ee0f5aaa68de98e79f9.jpg",
    "https://i.pinimg.com/736x/61/d4/79/61d479c6260c1c697e408051faa649ce.jpg",
    "https://i.pinimg.com/736x/79/a5/25/79a525907f9f6997cc036a3dcfef7aca.jpg",
    "https://i.pinimg.com/1200x/cb/aa/b2/cbaab2ef5c3a56d6b9af4a01f0adebd4.jpg",
    "https://i.pinimg.com/1200x/c6/41/8c/c6418c88475cbf8d9ef8ec3e588753fe.jpg",
    "https://i.pinimg.com/1200x/2e/22/10/2e2210f083f347902c98f5659548af96.jpg",
    "https://i.pinimg.com/736x/cf/9c/f4/cf9cf48be792e3a6afdaa234b5a52548.jpg",
    "https://i.pinimg.com/736x/df/8a/85/df8a8542a5b1f5be152e4cf1f125b65c.jpg",
    "https://i.pinimg.com/736x/95/22/56/952256a4c8d9fa8e870caa83eb1bbf0f.jpg",
    "https://i.pinimg.com/736x/1b/b9/ad/1bb9ad9a92289c6b3aae2dab75bfae99.jpg",
    "https://i.pinimg.com/736x/44/b6/7d/44b67d466dc59d923fae9b10ef3085a6.jpg",
    "https://i.pinimg.com/1200x/7c/a3/e4/7ca3e486b6ff40b44916c1acff1bed2a.jpg",
    "https://i.pinimg.com/1200x/63/62/96/636296080363e9b96455a21216972828.jpg"
  ]
},
    
];

let roundIdx = 0;
let itemIdx = 0;
let score = 0;
let shuffledItems = [];

function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
}

// دالة إظهار اسم الجولة
function showTransition(roundName, callback) {
    const transitionScreen = document.getElementById("round-transition");
    document.getElementById("transition-text").innerText = "الجولة: " + roundName;
    transitionScreen.style.display = "flex";
    
    setTimeout(() => {
        transitionScreen.style.display = "none";
        callback(); // تابع تنفيذ اللعبة بعد إخفاء الشاشة
    }, 2000);
}

function initRound() {
    shuffledItems = shuffle([...rounds[roundIdx].items]);
    itemIdx = 0;
    updateDisplay();
}

function updateDisplay() {
    document.getElementById("round-title").innerText = "جولة: " + rounds[roundIdx].name;
    document.getElementById("game-img").src = shuffledItems[itemIdx];
}

function nextItem() {
    itemIdx++;
    
    if (itemIdx >= 3) {
        roundIdx++;
        if (roundIdx < rounds.length) {
            // إظهار الشاشة ثم الانتقال للجولة
            showTransition(rounds[roundIdx].name, () => {
                initRound();
            });
        } else {
            alert("لقد انتهت جميع الجولات! نتيجتك: " + score);
            roundIdx = 0;
            score = 0;
            document.getElementById("score").innerText = score;
            initRound();
        }
    } else {
        updateDisplay();
    }
}

function addPoint() {
    score++;
    document.getElementById("score").innerText = score;
}
function minusPoint() {
    // نتأكد أن النتيجة لا تصبح أقل من صفر
    if (score > 0) {
        score--;
        document.getElementById("score").innerText = score;
    }
    function endGame() {
    // 1. نخفي واجهة اللعب الرئيسية
    document.getElementById("game-content").style.display = "none";
    
    // 2. نظهر واجهة النهاية
    document.getElementById("game-over").style.display = "flex";
    
    // 3. نضع النتيجة في النص الموجود في شاشة النهاية
    document.getElementById("final-score-text").innerText = "مجموع نقاطك النهائية: " + score;
}
function nextItem() {
    itemIdx++;
    
    // إذا وصلت للصورة الثالثة في الجولة الحالية
    if (itemIdx >= 3) {
        
        // هل هذه هي آخر جولة؟
        if (roundIdx === rounds.length - 1) {
            // نعم، انتهت كل الجولات! اذهب لشاشة النهاية
            endGame();
        } else {
            // لا، انتقل للجولة التالية
            roundIdx++;
            showTransition(rounds[roundIdx].name, initRound);
        }
        
    } else {
        // عرض الصورة التالية في نفس الجولة
        updateDisplay();
    }
}
function nextItem() {
    itemIdx++;
    
    // إذا انتهت الـ 3 صور في الجولة الحالية
    if (itemIdx >= 3) {
        
        // التحقق: هل هذه آخر جولة؟
        if (roundIdx >= rounds.length - 1) {
            // نعم! انتهت الجولات، استدعِ دالة النهاية
            endGame();
        } else {
            // لا، انتقل للجولة التالية بشكل طبيعي
            roundIdx++;
            showTransition(rounds[roundIdx].name, initRound);
        }
    } else {
        updateDisplay();
    }
}

function endGame() {
    // 1. إخفاء واجهة اللعب نهائياً
    document.getElementById("game-content").style.display = "none";
    
    // 2. إظهار شاشة النهاية
    const gameOverScreen = document.getElementById("game-over");
    gameOverScreen.style.display = "flex";
    gameOverScreen.style.flexDirection = "column";
    gameOverScreen.style.alignItems = "center";
    
    // 3. عرض النتيجة النهائية
    document.getElementById("final-score-text").innerText = "لقد حصلت على: " + score + " نقاط";
}

function restartGame() {
    // إعادة تصفير المتغيرات
    score = 0;
    roundIdx = 0;
    itemIdx = 0;
    document.getElementById("score").innerText = score;
    
    // إعادة إظهار اللعبة وإخفاء شاشة النهاية
    document.getElementById("game-content").style.display = "block";
    document.getElementById("game-over").style.display = "none";
    
    // البدء من جديد
    showTransition(rounds[0].name, initRound);
}
}

window.onload = () => showTransition(rounds[0].name, initRound);