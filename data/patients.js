// Data dummy pasien untuk testing. Ganti/sambungkan ke database/Google Sheet asli.
const patients = {
  '5271011234560001': {
    nama: 'Ahmad',
    hba1c: 5.2,
    status: 'normal',
    tanggalTes: '10 Agustus 2026'
  },
  '5271011234560002': {
    nama: 'Siti',
    hba1c: 6.0,
    status: 'prediabetes',
    tanggalTes: '10 Agustus 2026'
  },
  '5271011234560003': {
    nama: 'Budi',
    hba1c: 6.8,
    status: 'diabetes',
    tanggalTes: '10 Agustus 2026'
  }
};

function findPatientByNIK(nik) {
  return patients[nik] || null;
}

module.exports = { findPatientByNIK };