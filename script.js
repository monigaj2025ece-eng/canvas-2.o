let ratings = [];

function submitRating() {
  const ratingInput = document.getElementById("rating");
  const rating = parseFloat(ratingInput.value);

  if (rating >= 1 && rating <= 5) {
    ratings.push(rating);
    const avg = (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1);
    document.getElementById("avgRating").textContent = avg;
    ratingInput.value = "";
  } else {
    alert("Please enter a rating between 1 and 5.");
  }
}