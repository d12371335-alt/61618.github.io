<script type="text/javascript">
(function () {
    function GameLoader() {
        // 使用一個變數 self 鎖定住這層的 this，確保回呼函式抓得到資料
        var self = this; 

        this.init = function () {
            this._gameId = "406c04f585a04a50aab1572f4e852b06"; 
            this._container = document.getElementById("game");
            this._insertGameSDK();
        };

        this._insertGameSDK = function () {
            window["GD_OPTIONS"] = {
                gameId: self._gameId, // 這裡改用 self
                onEvent: function(event) {
                    if (event.name === "SDK_GAME_START") {
                        // 修正重點：確保網址組合正確，並使用 self._gameId
                        var gameSrc = "https://html5.gamedistribution.com/rvvASMiM/" + self._gameId + "/index.html";
                        document.getElementById("game").src = gameSrc;
                    }
                }
            };

            (function (d, s, id) {
                var js, fjs = d.getElementsByTagName(s)[0];
                if (d.getElementById(id)) return;
                js = d.createElement(s); js.id = id;
                js.src = "https://html5.api.gamedistribution.com/main.min.js";
                fjs.parentNode.insertBefore(js, fjs);
            })(document, "script", "gamedistribution-jssdk");
        };
    }
     
})();
</script>