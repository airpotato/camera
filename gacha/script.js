// 全体の画像リスト
const imageList = [
    "images/item1.png",
    "images/item2.png",
    "images/item3.png"
];

// 保存されたデータがあればそれを使い、なければ初期リストを使う
let savedData = localStorage.getItem('gacha_remaining');
let remainingImages = savedData ? JSON.parse(savedData) : [...imageList];

// カウンターを更新し、保存する関数
function updateCounter() {
    document.getElementById('remaining-count').innerText = remainingImages.length;
    localStorage.setItem('gacha_remaining', JSON.stringify(remainingImages));
}

// 初回読み込み時にカウンターを表示
window.onload = updateCounter;

// ガチャを回すメイン関数
function spinGacha() {
    const handle = document.getElementById('gacha-handle');
    const capsule = document.getElementById('gacha-capsule');
    const resultWindow = document.getElementById('result-window');
    const resultImage = document.getElementById('result-image');

    // 残りがない場合の処理
    if (remainingImages.length === 0) {
        alert("コンプリート！リセットしてね。");
        return;
    }

    // 連打防止：アニメーション中はハンドルをクリック不可に
    handle.style.pointerEvents = "none";

    // 前回の結果をリセット
    resultWindow.classList.remove('show');
    resultImage.src = "";

    // 抽選（アニメーション前に済ませておく）
    const randomIndex = Math.floor(Math.random() * remainingImages.length);
    const selectedImage = remainingImages[randomIndex];
    remainingImages.splice(randomIndex, 1); // リストから削除

    // 1. 演出開始：ハンドルを回す
    handle.classList.add('handle-spin');

    // 2. 0.5秒後：カプセルが落ちてくる
    setTimeout(() => {
        handle.classList.remove('handle-spin'); // ハンドルのアニメーションクラスを削除
        capsule.classList.add('capsule-drop');   // カプセルのアニメーション開始
    }, 500);

    // 3. 1.5秒後（カプセルが落ちきった頃）：アイテムを表示
    setTimeout(() => {
        capsule.classList.remove('capsule-drop'); // カプセルを隠す
        
        // カウンター更新（ここで保存される）
        updateCounter();

        // アイテム画像をセットし、読み込み完了後にウィンドウを表示
        resultImage.onload = () => {
            resultWindow.classList.add('show'); // アイテムウィンドウを飛び出させる
            handle.style.pointerEvents = "auto"; // ハンドルをクリック可能に戻す
        };

        resultImage.onerror = () => {
            //alert("画像が見つかりません");
            handle.style.pointerEvents = "auto";
        };
        
        resultImage.src = selectedImage;

    }, 1500); 
}

// リセット機能
function resetGacha() {
    remainingImages = [...imageList];
    localStorage.removeItem('gacha_remaining'); // ストレージもクリア
    updateCounter();
    
    // 画面表示をリセット
    document.getElementById('result-window').classList.remove('show');
    document.getElementById('result-image').src = "";
    
    alert("リセットしました！");
}
function closeResult() {
    const resultWindow = document.getElementById('result-window');
    resultWindow.classList.remove('show'); // ウィンドウを隠す
}