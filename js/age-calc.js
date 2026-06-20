function calculateAge() {
  const dobInput = document.getElementById("dob").value;
  const resultDiv = document.getElementById("result");

  // Elements to update
  const yearsText = document.getElementById("years-text");
  const monthsText = document.getElementById("months-text");
  const daysText = document.getElementById("days-text");

  // Validate if a date was actually picked
  if (!dobInput) {
    alert("Please select a valid date of birth.");
    return;
  }

  const dob = new Date(dobInput);
  const today = new Date();

  // Reset time to midnight for accurate day calculations
  dob.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  // Validate if the birth date is in the future
  if (dob > today) {
    alert("The date of birth cannot be in the future!");
    return;
  }

  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  let days = today.getDate() - dob.getDate();

  // If the current day is less than the birth day, roll back a month
  if (days < 0) {
    months--;
    // Get the total days in the previous month
    const previousMonth = new Date(today.getFullYear(), today.getMonth(), 0);
    days += previousMonth.getDate();
  }

  // If the current month is less than the birth month, roll back a year
  if (months < 0) {
    years--;
    months += 12;
  }

  // Update the HTML text contents
  yearsText.textContent = years;
  monthsText.textContent = months;
  daysText.textContent = days;

  // Reveal the hidden results section by removing Tailwind's 'hidden' class
  resultDiv.classList.remove("hidden");
}
