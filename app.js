async function check() {
    let shehar = document.getElementById("city").value;
    let resultDiv = document.getElementById("result");

    let link = `https://api.openweathermap.org/data/2.5/weather?q=${shehar}&appid=12d791ff2d65a8f65161706642f5cca6&units=metric`;

    try {
        let response = await fetch(link);
        let data = await response.json();

        resultDiv.innerHTML = `Garmi: ${data.main.temp}°C | Mausam: ${data.weather[0].main}`;

    } catch (error) {
        resultDiv.innerHTML = "Oho! Net ka masla hai ya shehar galat hai.";
    }
}