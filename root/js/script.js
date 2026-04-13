$(function(){

	// declare variables
	const form = document.getElementById('form_field');
	const emailInput = document.getElementById('input_field');
	const validationMsg = document.querySelector(".error_msg");
  const errorIcon = document.querySelector(".error_img");
	const email = emailInput.value;

	// validating function using regex
	function validateEmailInput(email){
		const emailRegex = /^\S+@\S+\.\S+$/;
		return emailRegex.test(email);
	}

	// function trigger when user inputs in the email field
	emailInput.addEventListener('input', function(){
		validationMsg.style.display = 'none';
	});

	// function on form submit
	form.addEventListener('submit', function(event){
		event.preventDefault();

		const email = emailInput.value;

		// Check if the email input is empty
		if(email.trim() === ''){
			// Display error message and icon
			validationMsg.innerHTML = 'Please provide a valid email address.';
			validationMsg.style.color = 'hsl(0, 93%, 68%)';
			validationMsg.style.display = 'block';
			errorIcon.style.display = 'block';
		}
		// Check if email input if it is valid
		else if(validateEmailInput(email)){
			// Display success message and hide icon
			validationMsg.innerHTML = 'Thank you for subscribing to our website!, You' + "'" + 're one step ahead.';
			validationMsg.style.color = 'hsl(120, 70%, 50%)';
			validationMsg.style.display = 'block';
			errorIcon.style.display = 'none';
		}
		// Check if email input is not empty but the input is invalid
		else{
			// Display error message and icon
			validationMsg.innerHTML = 'Kindly enter valid email address.';
			validationMsg.style.color = 'hsl(0, 93%, 68%)';
			validationMsg.style.display = 'block';
			errorIcon.style.display = 'block';
		}
	});

});
