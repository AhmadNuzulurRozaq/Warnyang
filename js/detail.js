const customerNameValue = document.getElementById("customerName");
const processButton = document.getElementById("prosesPesanan");
const overlay = document.getElementById("overlay");
const closeLayer = document.getElementById("closeLayer");


function checkoutProcess(){

    const customerNameInput = customerNameValue.value.trim();
    if (customerNameInput === ""){
        alert("Nama Pelanggan wajib diisi !");
        return;
    }

    const checkboxSelected = document.querySelectorAll('input[name="menuCheck"]:checked');
    let price = 0;
    let textMenu = []

    if(checkboxSelected.length === 0){
        alert("Pesanan wajib dipilih salah satu !");
        return;
    } else {
        checkboxSelected.forEach(item => {
            price += Number(item.value);
            let putText = item.parentElement.querySelector('h3').innerText;
    
            textMenu.push(putText);
        });

        let menuString = textMenu.join(", ");

        document.getElementById("output").innerHTML = 
        `
            <table border="0" style="width: 100%;">
                <tr>
                    <td style="width: 200px;">Nama Pelanggan</td>
                    <td>:</td>
                    <td>${customerNameInput}</td>
                </tr>
                <tr>
                    <td style="width: 200px;">Menu Yang Dipilih</td>
                    <td>:</td>
                    <td>${menuString}</td>
                </tr>
                <tr>
                    <td style="width: 200px;">Total</td>
                    <td>:</td>
                    <td>${price}</td>
                </tr>
            </table>
        `;

        }

    if(overlay.style.display = "none"){
        overlay.style.display = "flex"
    }


}
processButton.addEventListener('click', checkoutProcess);
closeLayer.addEventListener('click', function(offLayer){
    overlay.style.display = "none";
});