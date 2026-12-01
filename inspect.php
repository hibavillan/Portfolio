<?php
$c = file_get_contents('style.css');
echo "FILE START: [" . substr($c, 0, 40) . "]\n";
$idx = strpos($c, 'angeege');
echo "angeege at index: " . var_export($idx, true) . "\n";
if ($idx !== false) {
    echo "CONTEXT: [" . substr($c, $idx - 60, 120) . "]\n";
}
?>
