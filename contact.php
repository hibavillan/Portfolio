<?php
/**
 * contact.php
 * Sends contact form messages to the owner's email.
 * Primary method: PHP mail(). Returns JSON to the frontend.
 */

header('Content-Type: application/json');

// ------- Configuration -------
$to = 'hibanoushadvillan@gmail.com';

// ------- Helper: sanitize input -------
function clean($value) {
    return trim(strip_tags($value));
}

// ------- Only accept POST -------
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed.']);
    exit;
}

// ------- Retrieve fields -------
$name    = clean(isset($_POST['name']) ? $_POST['name'] : '');
$email   = clean(isset($_POST['email']) ? $_POST['email'] : '');
$subject = clean(isset($_POST['subject']) ? $_POST['subject'] : '');
$message = clean(isset($_POST['message']) ? $_POST['message'] : '');

// ------- Validation -------
if ($name === '' || $email === '' || $subject === '' || $message === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please fill in all fields.']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Please enter a valid email address.']);
    exit;
}

// ------- Build email -------
$emailSubject = $subject;

$body  = "You have received a new message from your portfolio website.\n\n";
$body .= "Name: " . $name . "\n";
$body .= "Email: " . $email . "\n";
$body .= "Subject: " . $subject . "\n\n";
$body .= "Message:\n" . $message . "\n";

// Headers (from = visitor so replies can be sent directly)
$headers  = "From: " . $name . " <" . $email . ">\r\n";
$headers .= "Reply-To: " . $email . "\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";

// ------- Send -------
$sent = @mail($to, $emailSubject, $body, $headers);

if ($sent) {
    echo json_encode(['success' => true, 'message' => 'Message sent successfully!']);
} else {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to send. Please try again later.']);
}
?>
