let isPhoneAvailable = true;
let isPhoneShop = true;

function procress_message(){
    return new Promise((resolve , reject)=>{
        if(!isPhoneShop){
            reject({
                name : 'Food Shop',
                message : 'Sorry... wrong shop',
            })
        }else if(!isPhoneAvailable){
            reject({
                name: 'Out of Stock',
                message:'Your Phone is not available for this time..',
            })
        }
        else{
            resolve({
                name :'Yes Phone xyz is avaialble ',
                message:'How manay quantity do you want to buy'
            })
        }
    })
}

procress_message()
.then(response => console.log(response))
.catch(error => console.log(error));