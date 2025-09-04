// api'ye istek atacak fonksiyon
const getMenu = async () => {
  try {
    // apiye istek at
    const response = await fetch("./db.json");

    //   json dan js ye cevir
    const data = await response.json();
    //   gelen veri içerisindeki menuyu return et
    return data.menu;
  } catch (error) {
    // hata durumunda bildirimde bulun
    console.log(`API Hatası: ${error}`);
    // eğer hata varsa geriye boş dizi döner
    return [];
  }
};

export default getMenu;
