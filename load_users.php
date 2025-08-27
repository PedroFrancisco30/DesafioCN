<?php
$arquivo = "usuarios.txt";

if (file_exists($arquivo) && filesize($arquivo) > 0) {
    $linhas = file($arquivo, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($linhas as $linha) {
        $dados = explode(";", $linha);
        if (count($dados) === 3) {
            echo "<tr>";
            echo "<td>" . htmlspecialchars($dados[0]) . "</td>";
            echo "<td>" . htmlspecialchars($dados[1]) . "</td>";
            echo "<td>" . htmlspecialchars($dados[2]) . "</td>";
            echo "</tr>";
        }
    }
}
?>
