let input=document.querySelector("input")


function addvalue(e)
{
    input.value+=e
}
function clearval()
{
    input.value=""
}
function deleting()
{
    input.value=input.value.slice(0,input.value.length-1)
}
function equalval()
{
    input.value=eval(input.value);
}