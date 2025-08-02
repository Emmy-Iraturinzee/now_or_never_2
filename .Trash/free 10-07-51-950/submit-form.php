<?php
$host = "localhost";
$dbname = "qtuser_vaptuser";       // Example: qtuser_vapt
$username = "qtuser_vaptuser";     // Example: qtuser_vaptuser
$password = "qtvaptuser";         // Example: qtvaptuser

$conn = new mysqli($host, $username, $password, $dbname);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$company = htmlspecialchars($_POST['company-name']);
$industry = htmlspecialchars($_POST['industry']);
$address = htmlspecialchars($_POST['address']);
$domain = htmlspecialchars($_POST['domain']);
$webapp = htmlspecialchars($_POST['webapp']);
$contact = htmlspecialchars($_POST['contact-person']);
$comments = htmlspecialchars($_POST['comments']);

$stmt = $conn->prepare("INSERT INTO vapt_submissions (company_name, industry, address, domain, web_app, contact_person, comments) VALUES (?, ?, ?, ?, ?, ?, ?)");
$stmt->bind_param("sssssss", $company, $industry, $address, $domain, $webapp, $contact, $comments);

if ($stmt->execute()) {
    header("Location: thank-you.html");
    exit();
} else {
    echo "Error: " . $stmt->error;
}

$stmt->close();
$conn->close();
?>
