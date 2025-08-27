<?php
$arquivo = "usuarios.txt";

if (isset($_POST['limpar'])) {
    // Apaga todo o conteúdo
    file_put_contents($arquivo, "");
    exit;
}

if (isset($_POST['nome']) && isset($_POST['email']) && isset($_POST['idade'])) {
    $nome = trim($_POST['nome']);
    $email = trim($_POST['email']);
    $idade = trim($_POST['idade']);

    if ($nome !== "" && $email !== "" && $idade !== "" && $idade > 0) {
        $linha = $nome . ";" . $email . ";" . $idade . "\n";
        file_put_contents($arquivo, $linha, FILE_APPEND);
    }
}
?>
