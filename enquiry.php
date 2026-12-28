<?php
/* Receives the bulk order form and emails it to Bliss Polymers.
   Needs hosting with PHP and working email (most cPanel hosting has both).
   Check the two settings below, then send a test enquiry before launch. */

const SEND_TO   = 'blisspolymers@yahoo.co.in';
const SEND_FROM = 'website@blisspolymers.com';   // create this mailbox on your hosting

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function reply(int $status, bool $ok): void {
    http_response_code($status);
    echo json_encode(['ok' => $ok]);
    exit;
}

function field(string $name, int $max): string {
    $value = $_POST[$name] ?? '';
    if (!is_string($value)) reply(422, false);
    $value = trim(str_replace("\r", '', $value));
    if ($name !== 'notes') $value = preg_replace('/[\x00-\x1F\x7F]+/', ' ', $value);
    if (strlen($value) > $max) reply(422, false);
    return $value;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') reply(405, false);
if (field('website', 200) !== '') reply(422, false);   // hidden box that only bots fill in

$labels = [
    'orderType'   => ['Order type', 60],
    'fullName'    => ['Name', 120],
    'companyName' => ['Company / shop', 160],
    'phone'       => ['Phone', 25],
    'email'       => ['Email', 160],
    'product'     => ['Product', 200],
    'quantity'    => ['Quantity', 120],
    'location'    => ['Delivery location', 200],
    'notes'       => ['Notes', 3000],
];
$data = [];
foreach ($labels as $name => [$label, $max]) $data[$name] = field($name, $max);

foreach (['fullName', 'companyName', 'phone', 'product', 'quantity', 'location'] as $name) {
    if ($data[$name] === '') reply(422, false);
}
$digits = strlen(preg_replace('/\D/', '', $data['phone']));
if ($digits < 10 || $digits > 15) reply(422, false);
if ($data['email'] !== '' && !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) reply(422, false);

$lines = ['New enquiry from the website', ''];
foreach ($labels as $name => [$label]) $lines[] = $label . ': ' . ($data[$name] !== '' ? $data[$name] : 'Not given');

$headers = [
    'From'         => 'Bliss Polymers Website <' . SEND_FROM . '>',
    'Content-Type' => 'text/plain; charset=utf-8',
];
if ($data['email'] !== '') $headers['Reply-To'] = $data['email'];

$subject = '=?UTF-8?B?' . base64_encode('Website enquiry: ' . $data['product']) . '?=';
$sent = mail(SEND_TO, $subject, implode("\n", $lines), $headers, '-f' . SEND_FROM);
reply($sent ? 200 : 502, $sent);
