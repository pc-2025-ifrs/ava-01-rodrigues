function mmc (...Valores)
{
    Valores = Valores.flat(Infinity)
let [a,b] = [Valores[0],Valores[1]]
if(!((a*b)+Infinity) || Valores.some((x) => x%1))
return "Entradas Inválidas";
    let result = max = Math.max(a,b);
while(Math.abs(result%a) + Math.abs(result%b))
result+=max;
return Valores[2] ? mmc(result, ...Valores.slice(2)) : result;
}
