$ErrorActionPreference='Stop'
New-Item -ItemType Directory -Force public/images,src/data | Out-Null
$slugs=@('s3cr3t_d0r460n','rgb_white_hacker','ntr_succubus','melt','library_ghost','icebreak22','ozyousama','hide-evidence')
$items=@()
foreach($slug in $slugs){
 $url="https://unityroom.com/games/$slug"
 $page=Invoke-WebRequest -UseBasicParsing $url
 $img=[regex]::Match($page.Content,'<meta property="og:image" content="([^"]+)"').Groups[1].Value
 $title=[System.Net.WebUtility]::HtmlDecode([regex]::Match($page.Content,'<meta property="og:title" content="([^"]+)"').Groups[1].Value) -replace ' \|.*$',''
 $desc=[System.Net.WebUtility]::HtmlDecode([regex]::Match($page.Content,'<meta property="og:description" content="([^"]+)"').Groups[1].Value)
 $ext=[IO.Path]::GetExtension(([uri]$img).AbsolutePath)
 Invoke-WebRequest -UseBasicParsing $img -OutFile "public/images/$slug$ext"
 $items+=@{slug=$slug;title=$title;description=$desc;image="/images/$slug$ext";source=$url;imageSource=$img}
}
$steam=Invoke-RestMethod 'https://store.steampowered.com/api/appdetails?appids=4658880&l=japanese'
$game=$steam.'4658880'.data
Invoke-WebRequest $game.header_image -OutFile 'public/images/summer.jpg'
$shots=@(); $i=0
foreach($shot in ($game.screenshots | Select-Object -First 3)){ $i++; Invoke-WebRequest $shot.path_full -OutFile "public/images/summer-$i.jpg"; $shots+="/images/summer-$i.jpg" }
$items+=@{slug='summer';title=$game.name;description=$game.short_description;image='/images/summer.jpg';screenshots=$shots;source='https://store.steampowered.com/app/4658880/';imageSource=$game.header_image}
$items | ConvertTo-Json -Depth 5 | Set-Content -Encoding utf8 src/data/imported.json
Write-Output ($items | Select-Object slug,title,description | ConvertTo-Json)
