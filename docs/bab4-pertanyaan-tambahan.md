# Jawaban Pertanyaan Tambahan (BAB 4, hal. 18-19)

**1. Apa perbedaan mengambil data melalui REST API dan GraphQL?**

REST API biasanya memiliki beberapa endpoint untuk mengambil data yang berbeda. Sedangkan GraphQL biasanya menggunakan satu endpoint dan kita bisa menentukan data apa saja yang ingin diambil.

Misalnya dengan REST kita mungkin perlu menggunakan beberapa endpoint untuk mendapatkan data anime dan data terkaitnya. Dengan GraphQL, kita bisa meminta semua data yang dibutuhkan dalam satu query.

**2. Mengapa GraphQL menggunakan variables dibanding menyisipkan keyword langsung ke query string?**

GraphQL menggunakan variables agar input dari user, seperti keyword pencarian, tidak langsung dimasukkan ke dalam query. Query dan data input dipisahkan. Jadi query tetap memiliki struktur yang sama dan input user dikirim sebagai data terpisah. Cara ini juga lebih aman dan lebih mudah dikelola.

**3. Apa risiko jika query GraphQL mengambil terlalu banyak field?**
Risiko mengambil terlalu banyak field adalah response menjadi lebih besar dan bisa membuat proses pengambilan data menjadi lebih berat. Karena itu, saya hanya mengambil field yang memang dibutuhkan oleh UI.

**4. Bagaimana cara mencegah race condition ketika user mengetik cepat?**

Untuk mencegah race condition, saya menggunakan AbortController untuk membatalkan request sebelumnya ketika ada request baru. Selain itu, saya menggunakan requestId untuk memastikan hanya response dari request terbaru yang digunakan. Di sisi UI juga digunakan debounce agar request tidak dikirim setiap kali user mengetik satu karakter.

Ditambah debounce di level UI yang mengurangi jumlah request selagi user masih ngetik.

**5. Jika response GraphQL memiliki struktur nested yang kompleks, bagaimana cara Anda menjaga agar komponen Vue tetap bersih?**

Saya menggunakan Data Mapper untuk mengubah response GraphQL yang nested menjadi data yang lebih sederhana sebelum diberikan ke komponen. Dengan begitu, komponen Vue hanya menerima data yang sudah siap digunakan dan tidak perlu mengetahui struktur response GraphQL.

**6. Kapan Anda akan memilih Apollo Client dibanding fetch biasa?**

Saya akan memilih Apollo Client jika aplikasi memiliki kebutuhan GraphQL yang lebih kompleks, misalnya banyak data yang saling berhubungan, membutuhkan cache, optimistic update, atau fitur realtime. Untuk project ini saya memilih fetch karena scope-nya masih sederhana dan hanya membutuhkan beberapa request GraphQL, sehingga tidak perlu menambahkan dependency tambahan.
