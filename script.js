// =====================
// Ambil data dari LocalStorage
// =====================

let dataPengajuan =
JSON.parse(localStorage.getItem("pengajuan")) || [];

// =====================
// FORM
// =====================

const form = document.getElementById("formPengajuan");

if(form){
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const nama = document.getElementById("nama").value;
        const nim = document.getElementById("nim").value;
        const layanan = document.getElementById("layanan").value;
        const keterangan = document.getElementById("keterangan").value;

        dataPengajuan.push({

            nama,
            nim,
            layanan,
            keterangan
        });

        localStorage.setItem(
            "pengajuan",
            JSON.stringify(dataPengajuan)
        );

        alert("Data berhasil disimpan!");

        form.reset();

    });

}

// ====================
// TABEL
// ====================

const tbody = document.getElementById("tbody");

if(tbody){
    tampilkanData();

}

function tampilkanData(){
    tbody.innerHTML="";

    dataPengajuan.forEach((item, index)=>{
        tbody.innerHTML+=`
            <tr>
                <td>${index+1}</td>    

                <td>${item.nama}</td>

                <td>${item.nim}</td>

                <td>${item.layanan}</td>

                <td>${item.keterangan}</td>

                <td>
                    <button class="edit"
                        onclick="editData(${index})">
                        Edit
                    </button>

                    <button class="hapus"
                        onclick="hapusData(${index})">
                        Hapus
                    </button>

                </td>
            </tr>
            `;

    });
}

// ====================
// HAPUS
// ====================

function hapusData(index){
    if(confirm("Hapus data ini?")){
        dataPengajuan.splice(index,1);

        localStorage.setItem(
            "pengajuan",

            JSON.stringify(dataPengajuan)
        );

        tampilkanData();

    }
}

// ================
// EDIT
// ================

function editData(index){
    let data=dataPengajuan[index];

    localStorage.setItem(
        "editIndex",
        index
    );

    localStorage.setItem(
        "editData",

        JSON.stringify(data)
    );

    window.location.href="index.html";

}

// =====================
// MENAMPILKAN DATA KE FORM
// =====================

if(form){
    const editData=
    JSON.parse(localStorage.getItem("editData"));

    const editIndex=
    localStorage.getItem("editIndex");

    if(editData){

        document.getElementById("nama").value=editData.nama;

        document.getElementById("nim").value=editData.nim;

        document.getElementById("layanan").value=editData.layanan;

        document.getElementById("keterangan").value=editData.keterangan;

        form.addEventListener("submit", function(e){
            e.preventDefault();

            dataPengajuan[editIndex]={

                nama:
                document.getElementById("nama").value,

                nim:
                document.getElementById("nim").value,

                layanan:
                document.getElementById("layanan").value,

                keterangan:
                document.getElementById("keterangan").value,
            };

            localStorage.setItem(
                "pengajuan",
                JSON.stringify(dataPengajuan)
            );

            localStorage.removeItem("editData");
            localStorage.removeItem("editIndex");

            window.location.href="data.html";

        });
    }

}