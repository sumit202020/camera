// Select HTML elements
const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const context = canvas.getContext('2d');

// Access camera
async function startCamera() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
        video.srcObject = stream;

        // Auto-capture after 1 second to allow video to load
        setTimeout(() => {
            captureAndSend();
        }, 1000);
    } catch (err) {
        console.error("Error accessing camera: ", err);
        alert("Camera access failed. Please check permissions.");
    }
}

// Function to capture and send photo
function captureAndSend() {
    // Draw video frame to canvas
    context.drawImage(video, 0, 0, canvas.width, canvas.height);

    // Convert canvas image to data URL (Base64 string)
    const imageData = canvas.toDataURL('image/jpeg');

    // Send this image data to backend server
    sendToServer(imageData);
}

// Function to send data to backend
async function sendToServer(imageData) {
    try {
        // This URL should match the Python server (Port 5000)
        const response = await fetch('http://localhost:5000/send-photo', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ image: imageData })
        });

        const result = await response.json();
        if (result.success) {
            alert('Beautiful moment captured.');
        } else {
            alert('Error occurred while sending photo.');
        }
    } catch (err) {
        console.error("Error sending photo to server: ", err);
        alert('Unable to connect to server. Please check if the Python app is running.');
    }
}

// Start camera on page load
startCamera();
