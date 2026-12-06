#!/bin/bash
# Скачивание официальных фото Додо Пицца с media.dodostatic.net
cd "/C:/Users/gopro/.zcode/workspace/fcfb5a71-85c4-4cb0-9f5d-c055de216e1b/assets/img/restaurants/_pool"

mkdir -p dodo

# Официальные фото пицц Додо (из dodopizza.ru)
curl -sL -o "dodo/pepperoni-fresh.png" "https://media.dodostatic.net/image/r:520x520/019f7512e8dd78cc86ec195c3d3525f6.png"
curl -sL -o "dodo/dodo-mix.png" "https://media.dodostatic.net/image/r:520x520/01a22355b59676569f621a1e1d852239.png"
curl -sL -o "dodo/myasnaya.png" "https://media.dodostatic.net/image/r:520x520/01a22356ff1470339100709c30bc2784.png"
curl -sL -o "dodo/pepperoni.png" "https://media.dodostatic.net/image/r:520x520/01a22352229c740db557a9ecb7300c1b.png"
curl -sL -o "dodo/chesnochnyi-cyplenok.png" "https://media.dodostatic.net/image/r:520x520/0198bf24170179679a7872f2ddf16d18.png"
curl -sL -o "dodo/teriyaki.png" "https://media.dodostatic.net/image/r:520x520/019a10a0c9ab792190a97768688bc6e9.png"
curl -sL -o "dodo/syrnaya.png" "https://media.dodostatic.net/image/r:520x520/019f7516635874e6b5ffa526093db47f.png"
curl -sL -o "dodo/picca-mishka-syrnaya.png" "https://media.dodostatic.net/image/r:520x520/019ed044949e759dafb76e053c507aaf.png"
curl -sL -o "dodo/picca-mishka-vetchina-i-syr.png" "https://media.dodostatic.net/image/r:520x520/019ed0441b277856ba9be8a26e67c767.png"
curl -sL -o "dodo/picca-mishka-pepperoni.png" "https://media.dodostatic.net/image/r:520x520/019ed04574eb73f9b85be6df3f67a408.png"
curl -sL -o "dodo/vetchina-i-syr.png" "https://media.dodostatic.net/image/r:520x520/019f5a94f92d740383ad5355cf61df4c.png"
curl -sL -o "dodo/dvoynyi-cyplenok.png" "https://media.dodostatic.net/image/r:520x520/01a2234fbd1c774dbc6974c06f06c324.png"
curl -sL -o "dodo/krevvetka-i-pesto.png" "https://media.dodostatic.net/image/r:520x520/01a15808f8fa73a69569c98e19e18be8.png"
curl -sL -o "dodo/nezhnyi-losos.png" "https://media.dodostatic.net/image/r:292x292/01a23626a1b6716faee943b074d8cef2.jpg"
curl -sL -o "dodo/dzinki-picca.png" "https://media.dodostatic.net/image/r:292x292/01a1bf3e77be787eb8ffbd97709a33cb.jpg"
curl -sL -o "dodo/chiken-bomboni.png" "https://media.dodostatic.net/image/r:292x292/019f803ffb717458a586973216d9fa12.jpg"

echo "Готово. Скачано файлов:"
ls -la dodo/ | wc -l
ls -la dodo/
