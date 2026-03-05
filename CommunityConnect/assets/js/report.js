/**
 * Community Connect — Report Issue Logic
 * Handles form submission to Firestore + image upload to Firebase Storage
 */

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('reportForm');
    const plazaSelect = document.getElementById('issuePlaza');

    if (!form) return;

    // Populate plaza dropdown from Firestore
    if (typeof plazasRef !== 'undefined') {
        plazasRef.orderBy('name').get().then(snapshot => {
            snapshot.forEach(doc => {
                const plaza = doc.data();
                const option = document.createElement('option');
                option.value = doc.id;
                option.textContent = plaza.name;
                option.dataset.name = plaza.name;
                plazaSelect.appendChild(option);
            });

            // Pre-select if a plaza is chosen in the header
            const savedPlaza = getCurrentPlaza();
            if (savedPlaza && savedPlaza !== 'all') {
                plazaSelect.value = savedPlaza;
            }
        });
    }

    // Configuration for Cloudinary
    // IMPORTANT: Replace these with your actual Cloudinary details
    const CLOUDINARY_CLOUD_NAME = 'dh3rqaxzl';
    const CLOUDINARY_UPLOAD_PRESET = 'community_connect_uploads'; // Must be an 'unsigned' preset

    // Form Submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const btn = document.getElementById('submitBtn');
        const alertsContainer = document.getElementById('reportAlerts');

        const plazaId = plazaSelect.value;
        const plazaName = plazaSelect.options[plazaSelect.selectedIndex]?.dataset?.name || '';
        const title = document.getElementById('issueTitle').value.trim();
        const category = document.getElementById('issueCategory').value;
        const location = document.getElementById('issueLocation').value.trim();
        const name = document.getElementById('submitterName').value.trim();
        const email = document.getElementById('submitterEmail').value.trim();
        const description = document.getElementById('issueDescription').value.trim();
        const photoFile = document.getElementById('issuePhoto').files[0];

        // Validation
        const errors = [];
        if (!plazaId) errors.push("Please select a plaza.");
        if (!title) errors.push("Issue title is required.");
        if (!category) errors.push("Please select a category.");
        if (!location) errors.push("Location is required.");
        if (!name) errors.push("Your name is required.");
        if (!email || !email.includes('@')) errors.push("Valid email is required.");
        if (description.length < 10) errors.push("Description must be at least 10 characters.");

        if (errors.length > 0) {
            showAlert(alertsContainer, `<strong>Please fix:</strong><br>${errors.join('<br>')}`, 'danger');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }

        // Submit
        btn.disabled = true;
        btn.innerHTML = '<span class="cc-spinner" style="width:20px;height:20px;border-width:2px;"></span> Submitting...';

        try {
            let photoURL = null;

            // Upload photo to Cloudinary if provided
            if (photoFile) {
                if (CLOUDINARY_CLOUD_NAME === 'YOUR_CLOUD_NAME' || CLOUDINARY_UPLOAD_PRESET === 'YOUR_UPLOAD_PRESET') {
                    throw new Error("Cloudinary is not configured. Please add your Cloud Name and Upload Preset in report.js");
                }

                const formData = new FormData();
                formData.append('file', photoFile);
                formData.append('upload_preset', CLOUDINARY_UPLOAD_PRESET);

                const response = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
                    method: 'POST',
                    body: formData
                });

                const data = await response.json();

                if (data.secure_url) {
                    photoURL = data.secure_url;
                } else {
                    throw new Error(data.error?.message || 'Failed to upload image. Please try again.');
                }
            }

            // Add to Firestore
            await issuesRef.add({
                plazaId,
                plazaName,
                title,
                category,
                location,
                reporterName: name,
                reporterEmail: email,
                description,
                photoURL,
                status: 'Pending',
                adminNote: null,
                createdAt: firebase.firestore.FieldValue.serverTimestamp(),
                updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            });

            showAlert(alertsContainer, '<strong>Success!</strong> Your report has been submitted. The admin will review it shortly.', 'success');
            form.reset();
            window.scrollTo({ top: 0, behavior: 'smooth' });

        } catch (err) {
            console.error('Submit error:', err);
            showAlert(alertsContainer, `<strong>Error!</strong> ${err.message}`, 'danger');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } finally {
            btn.disabled = false;
            btn.innerHTML = 'Submit Report <i class="bi bi-send ms-2"></i>';
        }
    });
});
