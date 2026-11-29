# ARINA 360 туршилтын сервер байршуулалт

Энэ тохиргоо нь GitHub дахь `хамгийн сүүлийн зип.zip`-ээс Express API серверийг Render дээр ажиллуулна.

## Render дээр нэг удаа хийх зүйл

1. https://render.com руу Google/GitHub эрхээр нэвтэр.
2. **New + → Blueprint** сонго.
3. GitHub-аас `garidod70-del/Arina360` репозиторыг холбо.
4. Branch: `main` сонгоод Blueprint-ийг deploy хий.
5. Үүссэн `arina360-demo-api` Web Service-ийн **Events/Logs** хэсэгт deploy амжилттай болсныг хүлээ.
6. Үйлчилгээний HTTPS хаяг дээр `/api/v1/health` нээж `{"status":"ok"}` ирж байгааг шалга.
7. GitHub → Arina360 → **Settings → Secrets and variables → Actions → Variables → New repository variable**:
   - Name: `ARENA360_API_BASE_URL`
   - Value: Render-ээс өгсөн үндсэн HTTPS хаяг (төгсгөлд нь slash нэмэхгүй).
8. GitHub → **Actions → Build APK from uploaded ARINA360 ZIP → Run workflow** ажиллуулж, амжилттай дууссаны дараа artifact тат.

## Туршилтын нэвтрэлт

- Тоглогч: `99112233`
- Заалны оператор: `88001122`

Энэ нь зөвхөн туршилтын сервер. `ARENA_DEMO_MODE=true` тул бодит хэрэглэгч, бодит SMS/QPay төлбөрт ашиглаж болохгүй. Render Free үйлчилгээ унтарч/сэрэх, өгөгдөл дахин эхлэхэд туршилтын өгөгдөл арилж болно. Бодит хэрэглээнд тусдаа production тохиргоо, нууц түлхүүр, тогтвортой диск/өгөгдлийн сан болон SMS/QPay үйлчилгээ шаардлагатай.
