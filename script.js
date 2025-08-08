const confirmBtnEl = document.getElementById("showConfirmButton");




confirmBtnEl.addEventListener("click", ()=>{
    Swal.fire({
        title: 'Are you sure?',
        text: 'Do you want to proceed with this action?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'yes, proceed!',
        cancelButtonText: 'No, cancel!',
    }).then((result) => {
        if(result.isConfirmed) {
            swal.fire(
                'Confirmed!',
                'You choose to proceed.',
                'success'
            );
        }
        else
        {
            swal.fire(
                'Cancelled',
                'You choose to cancel.',
                'error'
            )
        }
    });
});