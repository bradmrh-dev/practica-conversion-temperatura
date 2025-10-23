// Solicitar la temperatira en Celcius al usuario
let celsius = parseFloat(prompt("Ingrese la temperatura en grados Celsius:"));

if (isNaN(celsius)) {
    alert("Por favor, ingrese un número válido para la temperatura en Celsius.");
} else {
    // Convertir la temperatura a Fahrenheit y Kelvin
    let fahrenheit = (celsius * 9/5) + 32;
    let kelvin = celsius + 273.15;

    alert(
    celsius + " grados Celsius son " + fahrenheit.toFixed(2) + " grados Fahrenheit.\n" +
    celsius + " grados Celsius son " + kelvin.toFixed(2) + " Kelvin.");
}
