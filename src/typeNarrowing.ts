function getchai(kind: string | number) {
    if (typeof kind === 'string') {
        return `This is a string: ${kind.toUpperCase()}`;
    } else {
        return `This is a number: ${kind.toFixed(2)}`;
    }
}
console.log(getchai("hello"));
console.log(getchai(123.456));

function message(msg?:string) {
    if (msg) {
        return `Message: ${msg}`
    }
    // return `no message provided ${msg}`;
    return `no message provided`;
}
console.log(message("Hi there!"));
console.log(message());

function orderChai(size: 'small' | 'medium' | 'large' | number) {
    if (size === 'small') {
        return `order small chai`
    }
    else if (size === 'medium' || size === 'large') {
        return `order ${size} chai`
    }
    else {
        return `order :${size}`
    }
}

class ChaiKullhad {
    serve() {
        return `serve in kullhad`
    }
}
class chaiGlass{
    serve() {
        return `serve in glass`
    }
}


