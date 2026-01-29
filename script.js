$(document).ready(function () {
    const $password = $('#password');
    const $toggle = $('#togglePassword');
    const $eyeOpen = $('.eye-open');
    const $eyeClosed = $('.eye-closed');

    $toggle.on('click', function () {
        const isHidden = $password.attr('type') === 'password';
        $password.attr('type', isHidden ? 'text' : 'password');

        if (isHidden) {
            $eyeOpen.hide();
            $eyeClosed.show();
        } else {
            $eyeOpen.show();
            $eyeClosed.hide();
        }
    });
});