<?php
$con = mysqli_connect('localhost', 'root', '', 'contact',3307);

if (isset($_POST['submit'])) {
    $name = $_POST['Name'];
    $email = $_POST['Email'];
    $subject = $_POST['Subject'];
    $message = $_POST['Message'];

    $query = "INSERT INTO entry_details ( Name, Email, Subject, Message) VALUES ('$name', '$email', '$subject', '$message')";
    $run = mysqli_query($con, $query);

    if ($run) {
       header("thank.html");
    } else {
        echo "Error: " . mysqli_error($con);
    }
}
?>
