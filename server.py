
import asyncio
import json
import random
from datetime import datetime
from websockets.asyncio.server import serve

ROBOT_STATES = [
    {"name": "BEKLEME (IDLE)", "className": "idle", "icon": "●", "description": "Robot yeni görev bekliyor."},
    {"name": "GÖREV İŞLENİYOR", "className": "processing", "icon": "⚙", "description": "Robot görev bilgilerini işliyor."},
    {"name": "YÜKSÜZ HAREKET", "className": "unloaded", "icon": "➤", "description": "Robot yüksüz olarak hareket ediyor."},
    {"name": "YÜKLÜ HAREKET", "className": "loaded", "icon": "▣", "description": "Robot yük taşıyarak hareket ediyor."},
    {"name": "PLC KOMUTU BEKLENİYOR", "className": "plc", "icon": "◷", "description": "Robot PLC sisteminden komut bekliyor."},
    {"name": "DÖNÜŞ", "className": "turning", "icon": "↻", "description": "Robot yön değiştiriyor."},
    {"name": "HATA", "className": "error", "icon": "⚠", "description": "Robot sisteminde hata oluştu!"},
    {"name": "ACİL STOP", "className": "emergency", "icon": "■", "description": "Acil durdurma durumu aktif!"}
]

async def send_robot_data(websocket):
    print("Kontrol paneline bağlantı kuruldu.")

    async def send_updates():
        while True:
            state = random.choice(ROBOT_STATES)

            data = {
                "type": "robot_update",
                "state": state,
                "pickup": "A-01",
                "drop": "B-04",
                "qr": "QR-" + str(random.randint(1000, 9999)),
                "time": datetime.now().strftime("%H:%M:%S")
            }

            await websocket.send(json.dumps(data, ensure_ascii=False))
            print("Gönderilen durum:", state["name"])

            await asyncio.sleep(3)

    sender = asyncio.create_task(send_updates())

    try:
        async for message in websocket:
            try:
                data = json.loads(message)

                if data.get("type") == "robot_command":
                    command = data.get("command")
                    print("Alınan manuel kontrol komutu:", command)

            except json.JSONDecodeError:
                print("Geçersiz veri alındı.")

    finally:
        sender.cancel()

async def main():
    async with serve(send_robot_data, "localhost", 8765):
        print("MERGEN PARS WebSocket sunucusu başlatıldı.")
        print("Adres: ws://localhost:8765")
        await asyncio.Future()

if __name__ == "__main__":
    asyncio.run(main())

