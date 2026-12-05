# Beyond the Coast · 6.3

Osobisty planer KZ · Fuerteventura, 7–14 grudnia 2026.

## Publikacja na istniejącym GitHub Pages

1. Rozpakuj ZIP. Wgraj **zawartość** do głównego katalogu repozytorium `fuerteventura-2026`, nie nadrzędny folder ZIP-a. Zachowaj katalog `vendor/` i plik `.nojekyll`; podmień pliki o tych samych nazwach. Nie trzeba kasować innych plików.
2. Użyj [Upload files](https://github.com/zbyszekklipow/fuerteventura-2026/upload/main), dodaj pliki i zatwierdź **Commit changes**. W [Actions](https://github.com/zbyszekklipow/fuerteventura-2026/actions) zaczekaj na zielony wynik Pages.
3. Na tym samym adresie co dotąd otwórz planer online na obu iPhone’ach. W **Info** sprawdź wersję **6.3**, a na górnym pasku status **Offline: gotowe**. Jeśli nadal widzisz starą wersję, zamknij i otwórz planer ponownie w Safari z internetem. Do zainstalowania: **Udostępnij → Dodaj do ekranu początkowego**.
4. Przed usuwaniem ikony lub czyszczeniem danych: **Nasze → Eksport JSON**. Notatki, ulubione, checklista i budżet są osobne dla każdego urządzenia, bez automatycznej synchronizacji. Migracja odczytuje poprzednie wersje na tym samym adresie. Zmiana adresu wymaga eksportu/importu.

## Dzisiaj w trasie i budżet

- Na ekranie startowym pojawia się następny punkt harmonogramu w czasie Wysp Kanaryjskich; planer nie odczytuje GPS.
- **Nasze → Budżet**: przelicznik z oficjalnej tabeli A NBP, pobierany przy otwarciu widoku i odświeżany co około 30 minut, gdy jest otwarty. Kurs NBP jest publikowany w dni robocze, a urządzenie może wyświetlić datowany ostatni kurs bez sieci. Wydatki nie są przeliczane ponownie po zmianie kursu. Jeśli podasz faktyczne PLN z karty, zapiszemy tę kwotę zamiast szacunku.

## Pogoda i mapa

- **Google Maps**: siedem oficjalnych podglądów z opcji „Umieszczanie mapy”, bez klucza API. Zakładka **Mapa**: u góry podgląd wybranego obszaru, niżej OpenStreetMap z punktami planu. Podglądy Google są online.
- W **Info** dodano komunikaty i wydarzenia, przy wybranych dniach też skrót. Linki AEMET, DGT, Aena i przewoźników służą do kontroli przed wyjazdem.

- Prognoza modelowa [Open‑Meteo](https://open-meteo.com/en/docs) dla kilku punktów każdego dnia, czas Wysp Kanaryjskich. Otwórz **Pogoda** i wybierz datę; rozwiń prognozę godzinową. Aplikacja pobiera prognozę po otwarciu widoku i odnawia ją co ok. 30 min, gdy jest otwarta, a przy braku połączenia może pokazać zapisaną kopię z datą.
- Mapa ulic © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), biblioteka Leaflet (licencja w `vendor/`). Punkty obszaru nie zastępują wejścia lub parkingu; dla dokładnego dojazdu użyj przycisków. Nie przyjmuj, że Google zawsze omija szuter. Podkład mapy, nowa prognoza i linki do rezerwacji wymagają internetu.
- Na wyjazd pobierz **mapę offline Fuerteventury** w Mapach Google. Plan, notatki, lista punktów i lokalne zapisy są dostępne po pierwszym uruchomieniu online. Niezależnie sprawdź możliwość otwarcia w trybie samolotowym.
- **8.12 o 09:30** odbiór CICAR, **12.12 ok. 13:15** planowany wcześniejszy zwrot po uzgodnieniu (mail rezerwacji 16:00, godziny oddziału do 14:00). Cofete w niedzielę 13.12 tylko osobnym, potwierdzonym transportem. Lot powrotny 14.12 według rezerwacji; godziny lotu i transferu sprawdź w Strefie Klienta ITAKI.
- GitHub Pages w tym repozytorium jest publiczny. Zdjęcie i treść planu są widoczne dla osób, które znają adres. Lokalny budżet i notatki nie są publikowane.

## Podgląd na komputerze

Do pełnego trybu offline wymagana jest strona HTTPS albo lokalny serwer pod `localhost`. Samo otwarcie `index.html` z ZIP-a nie instaluje aplikacji offline.
