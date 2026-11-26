const { __esModule } = require("@babel/generator");

function isPrime(number)
{   
    if(number == 2)
        {
            return true
        }
    if(number == 1)
        {
            return false
        }
    
    result = Math.sqrt(number)


    
    for(i = 2; i <= result; i++)
        {
            if(number % i == 0)
                {
                    return false
                } 
        }
    
    return true;
}

isPrime(2)

module.exports =
{
    isPrime : isPrime
};