<?php

$json = file_get_contents(
    "https://TUUSUARIO.github.io/isb-iraurgi-scraper/resultados.json"
);

$data = json_decode($json, true);

?>

<!DOCTYPE html>
<html lang="es">

<head>

<meta charset="UTF-8">

<title>Resultados ISB</title>

<style>

body{
    font-family:Arial;
    background:#f5f5f5;
    padding:20px;
}

.partido{
    background:white;
    border:1px solid #ccc;
    border-radius:8px;
    padding:15px;
    margin-bottom:15px;
}

</style>

</head>

<body>

<h1>Resultados ISB</h1>

<?php foreach($data as $partido): ?>

    <div class="partido">

        <?= htmlspecialchars($partido['texto']) ?>

    </div>

<?php endforeach; ?>

</body>
</html>
