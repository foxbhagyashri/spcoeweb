<?php
// Ensure this script only handles POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    exit(json_encode(['success' => false, 'message' => 'Method Not Allowed']));
}

// Read the raw JSON input from the JavaScript Fetch API
$rawInput = file_get_contents('php://input');
$inputData = json_decode($rawInput, true);

// Get the full name from either JSON or standard POST fallback
$fullName = '';
if (!empty($inputData)) {
    $fullName = trim($inputData['fullName'] ?? '');
} else {
    $fullName = trim($_POST['name'] ?? '');
}

// Split full name into first and last name
$nameParts = explode(' ', $fullName, 2);
$firstName = $nameParts[0] ?? '';
$lastName  = $nameParts[1] ?? '';

// Build payload
if (empty($inputData)) {

    $selectedProgram = trim($_POST['program'] ?? '');

    $payload = [
        "firstName"    => $firstName,
        "lastName"     => $lastName,
        "email"        => trim($_POST['email'] ?? ''),
        "phoneNumber"  => trim($_POST['phone'] ?? ''),
        "city"         => trim($_POST['city'] ?? ''),
        "subSource"    => "website_form",
            "program" => $selectedProgram,
            "course"  => $selectedProgram,
        
    ];

} else {

    $selectedProgram = trim($inputData['program'] ?? '');

    $payload = [
        "firstName"      => $firstName,
        "lastName"       => $lastName,
        "email"          => trim($inputData['email'] ?? ''),
        "phoneNumber"    => trim($inputData['phoneNumber'] ?? ''),
        "city"           => trim($inputData['city'] ?? ''),
        "subSource"      => "website_form",
            "program" => $selectedProgram,
            "course"  => $selectedProgram,
        "landingPageUrl" => $inputData['landingPageUrl'] ?? '',
        "referringUrl"   => $inputData['referringUrl'] ?? '',
        "utmSource"      => $inputData['utmSource'] ?? null,
        "utmMedium"      => $inputData['utmMedium'] ?? null,
        "utmCampaign"    => $inputData['utmCampaign'] ?? null
    ];
}

// Secret verification key
$secret = "My_Webhook_Secret_Key";

$jsonPayload = json_encode($payload, JSON_UNESCAPED_SLASHES);

// Generate webhook signature
$signature = 'sha256=' . hash_hmac(
    'sha256',
    $jsonPayload,
    $secret
);

$curl = curl_init();

curl_setopt_array($curl, [
    CURLOPT_URL            => 'https://spcoe.foxaircomm.co.in/api/webhook-leads/lead',
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => $jsonPayload,
    CURLOPT_HTTPHEADER     => [
        'Content-Type: application/json',
        'X-Webhook-Signature: ' . $signature
    ]
]);

$response  = curl_exec($curl);
$httpCode  = curl_getinfo($curl, CURLINFO_HTTP_CODE);
$curlError = curl_error($curl);

curl_close($curl);

$isJsonRequest = false;
$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
$accept = $_SERVER['HTTP_ACCEPT'] ?? '';
if (stripos($contentType, 'application/json') !== false || stripos($accept, 'application/json') !== false) {
    $isJsonRequest = true;
}

header('Content-Type: application/json');

if ($curlError) {
    if (!$isJsonRequest) {
        header('Location: thank_you.php');
        exit;
    }
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'cURL Error: ' . $curlError
    ]);
    exit;
}

$responseData = json_decode($response, true);

$success = $httpCode >= 200 && $httpCode < 300;

$output = [
    'success'  => $success,
    'httpCode' => $httpCode
];

if ($responseData !== null) {
    $output = array_merge($output, $responseData);
} else {
    $output['message'] = trim($response) !== '' ? $response : ($success ? 'Lead submitted successfully.' : 'An error occurred during submission.');
}

if (!$isJsonRequest) {
    if ($success) {
        header('Location: thank_you.php');
        exit;
    }
    http_response_code($httpCode ?: 500);
    echo '<p>Submission failed. Please go back and try again.</p>';
    exit;
}

if (!$success) {
    http_response_code($httpCode ?: 500);
}

echo json_encode($output);
exit;
?>
