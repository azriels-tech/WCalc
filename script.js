let result = document.getElementById('result')

function changeValue(input){
	result.value += input;
}

function clearDisplay(){
	result.value = "";
}

function calculate(){
	result.value = eval(result.value)
}