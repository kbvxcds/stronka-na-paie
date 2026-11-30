
/* =====================================
   DEVMaster - GŁÓWNY SKRYPT
   ===================================== */

// Baza lekcji. Każda lekcja ma tytuł, opis, zastosowanie i kod.
const lessons = {

    php: [
        {
            id: "php-1",
            title: "mysqli_connect() - połączenie z bazą",
            description: "Łączy PHP z bazą danych MySQL. Przyjmuje adres serwera, użytkownika, hasło i nazwę bazy.",
            usage: "Używasz na początku pliku PHP, kiedy chcesz pobierać lub zapisywać dane w bazie.",
            code: `<?php
$conn = mysqli_connect(
    "localhost",
    "root",
    "",
    "warsztat"
);

if (!$conn) {
    die("Błąd połączenia: " . mysqli_connect_error());
}
?>`
        },
        {
            id: "php-2",
            title: "mysqli_query() - wykonywanie zapytania",
            description: "Wysyła zapytanie SQL do bazy danych. Wynik SELECT możesz później przetwarzać.",
            usage: "Używasz do SELECT, INSERT, UPDATE i DELETE.",
            code: `<?php
$sql = "SELECT * FROM klienci";
$result = mysqli_query($conn, $sql);
?>`
        },
        {
            id: "php-3",
            title: "mysqli_fetch_array() - pobieranie wierszy",
            description: "Pobiera kolejny wiersz z wyniku zapytania i zwraca go jako tablicę.",
            usage: "Najczęściej używasz w pętli while, aby wyświetlić wiele rekordów.",
            code: `<?php
while ($row = mysqli_fetch_array($result)) {
    echo $row['imie'] . " ";
    echo $row['nazwisko'] . "<br>";
}
?>`
        },
        {
            id: "php-4",
            title: "mysqli_free_result() - zwalnianie wyniku",
            description: "Zwalnia pamięć zajmowaną przez wynik zapytania.",
            usage: "Po zakończeniu pracy z wynikiem SELECT.",
            code: `<?php
mysqli_free_result($result);
?>`
        },
        {
            id: "php-5",
            title: "mysqli_close() - zamknięcie połączenia",
            description: "Kończy połączenie PHP z bazą danych.",
            usage: "Na końcu skryptu, gdy nie potrzebujesz już połączenia.",
            code: `<?php
mysqli_close($conn);
?>`
        },
        {
            id: "php-6",
            title: "var_dump() i print_r()",
            description: "Pokazują zawartość zmiennej lub tablicy. var_dump pokazuje również typ danych.",
            usage: "Przy debugowaniu, gdy nie wiesz, co znajduje się w zmiennej.",
            code: `<?php
$tablica = ["Kuba", 19, "Technik informatyk"];

echo "<pre>";
var_dump($tablica);
print_r($tablica);
echo "</pre>";
?>`
        },
        {
            id: "php-7",
            title: "isset() i empty()",
            description: "isset sprawdza, czy zmienna istnieje i nie ma wartości null. empty sprawdza, czy wartość jest pusta.",
            usage: "Przy sprawdzaniu danych z formularza.",
            code: `<?php
if (isset($_POST['wyslij'])) {
    echo "Formularz wysłany";
}

if (empty($_POST['imie'])) {
    echo "Nie wpisano imienia";
}
?>`
        },
        {
            id: "php-8",
            title: "die() i exit",
            description: "Natychmiast zatrzymują wykonywanie skryptu PHP.",
            usage: "Do przerwania działania, gdy wystąpi błąd lub nie można kontynuować.",
            code: `<?php
if (!$conn) {
    die("Brak połączenia z bazą");
}

echo "Ten tekst wykona się tylko wtedy, gdy skrypt nie został zatrzymany.";
?>`
        },
        {
            id: "php-9",
            title: "count(), in_array(), array_key_exists()",
            description: "count liczy elementy tablicy. in_array sprawdza, czy wartość znajduje się w tablicy. array_key_exists sprawdza istnienie klucza.",
            usage: "Do sprawdzania i analizowania tablic.",
            code: `<?php
$osoby = ["Kuba", "Adam", "Ola"];
$uzytkownik = ["imie" => "Kuba"];

echo count($osoby); // 3

if (in_array("Ola", $osoby)) {
    echo "Znaleziono Olę";
}

if (array_key_exists("imie", $uzytkownik)) {
    echo $uzytkownik['imie'];
}
?>`
        },
        {
            id: "php-10",
            title: "explode() i implode()",
            description: "explode dzieli tekst na tablicę. implode łączy elementy tablicy w jeden tekst.",
            usage: "Do zamiany tekstu na elementy i odwrotnie.",
            code: `<?php
$tekst = "PHP, HTML, CSS";

$tablica = explode(", ", $tekst);

print_r($tablica);

$nowyTekst = implode(" | ", $tablica);

echo $nowyTekst;
?>`
        },
        {
            id: "php-11",
            title: "trim(), strtolower(), strtoupper()",
            description: "trim usuwa białe znaki z początku i końca. strtolower zmienia tekst na małe litery, strtoupper na wielkie.",
            usage: "Do porządkowania danych tekstowych.",
            code: `<?php
$imie = "  Kuba  ";

$imie = trim($imie);
echo strtolower($imie);
echo strtoupper($imie);
?>`
        },
        {
            id: "php-12",
            title: "strlen(), str_replace()",
            description: "strlen zwraca długość tekstu w bajtach. str_replace zamienia wskazany fragment tekstu.",
            usage: "Do sprawdzania długości i modyfikowania tekstu.",
            code: `<?php
$tekst = "Lubię PHP";

echo strlen($tekst);

$nowy = str_replace("PHP", "JavaScript", $tekst);

echo $nowy;
?>`
        },
        {
            id: "php-13",
            title: "htmlspecialchars()",
            description: "Zamienia znaki specjalne HTML na bezpieczne encje. Chroni wyświetlanie danych przed wstrzyknięciem kodu HTML.",
            usage: "Stosuj przy wyświetlaniu danych pochodzących od użytkownika.",
            code: `<?php
$tekst = "<script>alert('test')</script>";

echo htmlspecialchars(
    $tekst,
    ENT_QUOTES,
    "UTF-8"
);
?>`
        },
        {
            id: "php-14",
            title: "$_POST i $_GET",
            description: "$_POST odbiera dane przesłane metodą POST. $_GET odbiera dane zapisane w adresie URL.",
            usage: "Do odbierania danych z formularzy i parametrów adresu.",
            code: `<?php
$imie = $_POST['imie'] ?? '';

$id = $_GET['id'] ?? '';

echo htmlspecialchars($imie);
echo htmlspecialchars($id);
?>`
        },
        {
            id: "php-15",
            title: "header() - przekierowanie",
            description: "Wysyła nagłówek HTTP. Możesz przekierować użytkownika na inną stronę.",
            usage: "Musi zostać wykonane przed wysłaniem jakiegokolwiek HTML lub echo.",
            code: `<?php
header("Location: index.php");
exit;
?>`
        },
        {
            id: "php-16",
            title: "mysqli_num_rows()",
            description: "Zwraca liczbę wierszy zwróconych przez zapytanie SELECT.",
            usage: "Do sprawdzania, czy zapytanie znalazło rekordy.",
            code: `<?php
$result = mysqli_query($conn, "SELECT * FROM klienci");

echo mysqli_num_rows($result);
?>`
        },
        {
            id: "php-17",
            title: "mysqli_insert_id()",
            description: "Zwraca ID ostatnio dodanego rekordu w bieżącym połączeniu.",
            usage: "Po wykonaniu INSERT, gdy tabela ma automatyczne ID.",
            code: `<?php
mysqli_query($conn,
    "INSERT INTO klienci (imie) VALUES ('Kuba')"
);

$id = mysqli_insert_id($conn);

echo $id;
?>`
        },
        {
            id: "php-18",
            title: "mysqli_affected_rows()",
            description: "Zwraca liczbę wierszy zmienionych przez ostatnie zapytanie INSERT, UPDATE lub DELETE.",
            usage: "Do sprawdzania, ile rekordów zostało zmienionych.",
            code: `<?php
mysqli_query($conn,
    "UPDATE klienci SET imie='Adam' WHERE id=1"
);

echo mysqli_affected_rows($conn);
?>`
        }
    ],

    javascript: [
        {
            id: "js-1",
            title: "const, let i var",
            description: "const tworzy zmienną, której nie można ponownie przypisać. let pozwala zmieniać wartość. var jest starszym sposobem deklaracji.",
            usage: "Używaj const domyślnie, a let wtedy, gdy zmienna będzie się zmieniać.",
            code: `const imie = "Kuba";
let punkty = 0;

punkty = punkty + 10;

console.log(imie, punkty);`
        },
        {
            id: "js-2",
            title: "querySelector()",
            description: "Pobiera pierwszy element HTML pasujący do podanego selektora CSS.",
            usage: "Gdy chcesz pobrać konkretny element strony.",
            code: `const przycisk = document.querySelector("#btn");
const karta = document.querySelector(".karta");`
        },
        {
            id: "js-3",
            title: "querySelectorAll()",
            description: "Pobiera wszystkie elementy pasujące do selektora. Zwraca listę elementów.",
            usage: "Gdy chcesz wykonać operację na wielu elementach.",
            code: `const karty = document.querySelectorAll(".karta");

karty.forEach((karta) => {
    karta.classList.add("aktywny");
});`
        },
        {
            id: "js-4",
            title: "addEventListener()",
            description: "Podłącza reakcję na zdarzenie, np. kliknięcie, pisanie lub wysłanie formularza.",
            usage: "Do obsługi interakcji użytkownika.",
            code: `const btn = document.querySelector("#btn");

btn.addEventListener("click", () => {
    console.log("Kliknięto przycisk");
});`
        },
        {
            id: "js-5",
            title: "preventDefault()",
            description: "Blokuje domyślne zachowanie przeglądarki, np. automatyczne wysłanie formularza.",
            usage: "Gdy formularz ma być obsłużony przez JavaScript.",
            code: `const form = document.querySelector("#formularz");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    console.log("Formularz przechwycony");
});`
        },
        {
            id: "js-6",
            title: "textContent i innerHTML",
            description: "textContent zmienia zwykły tekst. innerHTML wstawia zawartość interpretowaną jako HTML.",
            usage: "Do zmieniania zawartości elementów strony. Dla danych użytkownika preferuj textContent.",
            code: `const wynik = document.querySelector("#wynik");

wynik.textContent = "Zwykły tekst";

wynik.innerHTML = "<strong>Pogrubiony tekst</strong>";`
        },
        {
            id: "js-7",
            title: "value",
            description: "Pobiera lub ustawia wartość pola formularza.",
            usage: "Do pobierania danych z input, textarea lub select.",
            code: `const pole = document.querySelector("#imie");

console.log(pole.value);

pole.value = "Kuba";`
        },
        {
            id: "js-8",
            title: "classList.add(), remove(), toggle()",
            description: "Dodaje, usuwa lub przełącza klasę CSS elementu.",
            usage: "Do zmiany wyglądu elementu za pomocą klas CSS.",
            code: `const karta = document.querySelector(".karta");

karta.classList.add("aktywny");
karta.classList.remove("aktywny");
karta.classList.toggle("aktywny");`
        },
        {
            id: "js-9",
            title: "this",
            description: "W atrybucie onclick przekazuje konkretny element HTML, który wywołał funkcję.",
            usage: "Gdy funkcja ma zmienić element, na którym kliknięto.",
            code: `function kliknij(element) {
    element.textContent = "Kliknięto!";
    element.classList.add("aktywny");
}

// HTML:
// <button onclick="kliknij(this)">Kliknij</button>`
        },
        {
            id: "js-10",
            title: "forEach()",
            description: "Wykonuje podaną funkcję dla każdego elementu tablicy.",
            usage: "Do przechodzenia po wszystkich elementach.",
            code: `const liczby = [10, 20, 30];

liczby.forEach((liczba) => {
    console.log(liczba);
});`
        },
        {
            id: "js-11",
            title: "map() i filter()",
            description: "map tworzy nową tablicę na podstawie elementów. filter tworzy nową tablicę z elementów spełniających warunek.",
            usage: "Do przekształcania i filtrowania danych.",
            code: `const liczby = [10, 20, 30];

const podwojone = liczby.map(n => n * 2);
const wieksze = liczby.filter(n => n > 15);

console.log(podwojone);
console.log(wieksze);`
        },
        {
            id: "js-12",
            title: "Template literals",
            description: "Pozwalają łączyć tekst i zmienne przy użyciu backticków oraz ${zmienna}.",
            usage: "Do budowania komunikatów i tekstów.",
            code: `const imie = "Kuba";
const punkty = 15;

const tekst = \`Gracz \${imie} ma \${punkty} punktów.\`;

console.log(tekst);`
        },
        {
            id: "js-13",
            title: "Operator trójargumentowy",
            description: "Krótki zapis warunku if/else w jednej instrukcji.",
            usage: "Gdy wybierasz jedną z dwóch wartości.",
            code: `const punkty = 15;

const status = punkty >= 10
    ? "Zdane"
    : "Niezdane";

console.log(status);`
        },
        {
            id: "js-14",
            title: "keydown",
            description: "Reaguje na naciśnięcie klawisza na klawiaturze.",
            usage: "Np. do wykrywania Enter lub Escape.",
            code: `document.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        console.log("Wciśnięto Enter");
    }
});`
        }
    ],

    html: [
        {
            id: "html-1",
            title: "Podstawowy szkielet HTML",
            description: "Każda strona HTML zaczyna się od deklaracji DOCTYPE, elementu html, head i body.",
            usage: "To punkt startowy każdego dokumentu HTML.",
            code: `<!DOCTYPE html>
<html lang="pl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Moja strona</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <h1>Witaj!</h1>
    <script src="script.js" defer></script>
</body>
</html>`
        },
        {
            id: "html-2",
            title: "Semantyczne tagi",
            description: "header, nav, main, section, article, aside i footer dzielą stronę na logiczne części.",
            usage: "Do tworzenia czytelnej struktury strony.",
            code: `<header>Nagłówek</header>
<nav>Menu</nav>
<main>
    <section>
        <article>Treść artykułu</article>
    </section>
    <aside>Dodatkowe informacje</aside>
</main>
<footer>Stopka</footer>`
        },
        {
            id: "html-3",
            title: "Formularz i label",
            description: "form grupuje pola formularza. label opisuje pole, a atrybut for łączy opis z id pola.",
            usage: "Do tworzenia formularzy kontaktowych, logowania i rejestracji.",
            code: `<form action="zapisz.php" method="POST">
    <label for="imie">Imię:</label>
    <input type="text" id="imie" name="imie" required>

    <button type="submit">Wyślij</button>
</form>`
        },
        {
            id: "html-4",
            title: "Input i jego typy",
            description: "input tworzy pole do wprowadzania danych. Typ określa rodzaj przyjmowanych danych.",
            usage: "Do pól tekstowych, adresów e-mail, haseł, liczb i dat.",
            code: `<input type="text" name="imie">
<input type="email" name="email">
<input type="password" name="haslo">
<input type="number" name="wiek">
<input type="date" name="data">
<input type="checkbox" name="zgoda">`
        },
        {
            id: "html-5",
            title: "select i option",
            description: "select tworzy listę wyboru, a option określa poszczególne opcje.",
            usage: "Gdy użytkownik ma wybrać jedną pozycję z listy.",
            code: `<select name="opcja" id="opcja">
    <option value="">Wybierz</option>
    <option value="a">Opcja A</option>
    <option value="b">Opcja B</option>
</select>`
        },
        {
            id: "html-6",
            title: "Atrybuty name, id i class",
            description: "name identyfikuje dane wysyłane formularzem. id identyfikuje pojedynczy element, a class pozwala grupować elementy.",
            usage: "name jest ważne dla PHP, id i class pomagają w CSS i JS.",
            code: `<input
    type="text"
    id="imie"
    name="imie"
    class="pole"
>`
        },
        {
            id: "html-7",
            title: "data-* i dataset",
            description: "Atrybuty data-* przechowują własne dane w HTML. JavaScript odczytuje je przez dataset.",
            usage: "Do przechowywania np. ID rekordu lub dodatkowych informacji.",
            code: `<button data-id="42" id="btn">
    Usuń
</button>

<script>
const btn = document.querySelector("#btn");

console.log(btn.dataset.id);
</script>`
        },
        {
            id: "html-8",
            title: "Linki, obrazy i listy",
            description: "a tworzy link, img wyświetla obraz, ul i ol tworzą listy.",
            usage: "Do nawigacji, prezentacji zdjęć i wypunktowania informacji.",
            code: `<a href="https://example.com">Link</a>

<img src="zdjecie.jpg" alt="Opis zdjęcia">

<ul>
    <li>Pierwszy element</li>
    <li>Drugi element</li>
</ul>`
        },
        {
            id: "html-9",
            title: "Tabele",
            description: "table tworzy tabelę. tr oznacza wiersz, th nagłówek, a td komórkę.",
            usage: "Do prezentowania danych w wierszach i kolumnach.",
            code: `<table>
    <thead>
        <tr>
            <th>Imię</th>
            <th>Wiek</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <td>Kuba</td>
            <td>19</td>
        </tr>
    </tbody>
</table>`
        },
        {
            id: "html-10",
            title: "template",
            description: "template przechowuje fragment HTML, który nie jest od razu wyświetlany. Można go sklonować w JavaScript.",
            usage: "Do dynamicznego tworzenia powtarzalnych elementów.",
            code: `<template id="szablon">
    <div class="karta">
        <h3 class="tytul"></h3>
    </div>
</template>

<script>
const szablon = document.querySelector("#szablon");
const kopia = szablon.content.cloneNode(true);
document.body.appendChild(kopia);
</script>`
        }
    ],

    css: [
        {
            id: "css-1",
            title: "Selektory i klasy",
            description: "Selektor wskazuje elementy HTML, do których mają zostać zastosowane style. Kropka oznacza klasę, a # oznacza ID.",
            usage: "Do wybierania elementów strony.",
            code: `p {
    color: red;
}

.karta {
    padding: 20px;
}

#naglowek {
    font-size: 30px;
}`
        },
        {
            id: "css-2",
            title: "Zmienne CSS",
            description: "Wartości zapisane w custom properties możesz wykorzystywać w wielu miejscach.",
            usage: "Do przechowywania kolorów, odstępów i innych powtarzalnych wartości.",
            code: `:root {
    --kolor-glowny: #2563eb;
    --odstep: 16px;
}

.przycisk {
    background: var(--kolor-glowny);
    padding: var(--odstep);
}`
        },
        {
            id: "css-3",
            title: "Flexbox",
            description: "Flexbox ustawia elementy w rzędzie lub kolumnie i ułatwia ich wyrównywanie.",
            usage: "Do menu, pasków nawigacji i układów elementów.",
            code: `.rzad {
    display: flex;
    gap: 12px;
    align-items: center;
    justify-content: space-between;
}`
        },
        {
            id: "css-4",
            title: "Grid",
            description: "CSS Grid pozwala budować układy oparte na siatce wierszy i kolumn.",
            usage: "Do kart, galerii i paneli dashboardu.",
            code: `.siatka {
    display: grid;
    grid-template-columns:
        repeat(auto-fit, minmax(220px, 1fr));
    gap: 16px;
}`
        },
        {
            id: "css-5",
            title: "box-sizing",
            description: "border-box sprawia, że padding i border są wliczane do zadeklarowanej szerokości i wysokości.",
            usage: "Najczęściej ustawiane globalnie dla wszystkich elementów.",
            code: `* {
    box-sizing: border-box;
}`
        },
        {
            id: "css-6",
            title: "transition",
            description: "Definiuje płynne przejście między wartościami właściwości CSS.",
            usage: "Do animowania zmian koloru, rozmiaru, położenia i przezroczystości.",
            code: `.karta {
    transition: transform 0.2s ease;
}

.karta:hover {
    transform: translateY(-4px);
}`
        },
        {
            id: "css-7",
            title: "Media queries",
            description: "Pozwalają stosować inne style przy określonej szerokości ekranu.",
            usage: "Do tworzenia responsywnych stron.",
            code: `@media (max-width: 700px) {
    .menu {
        flex-direction: column;
    }
}`
        }
    ]
};

// Pobieramy elementy interfejsu
const navButtons = document.querySelectorAll(".nav-btn");
const pages = document.querySelectorAll(".page");
const pageTitle = document.querySelector("#page-title");

// Liczba wszystkich lekcji
const totalLessons = Object.values(lessons)
    .reduce((sum, group) => sum + group.length, 0);

// Postęp zapisany w LocalStorage
let completed = JSON.parse(
    localStorage.getItem("devmaster-completed") || "[]"
);

// Zapis postępu
function saveProgress() {
    localStorage.setItem(
        "devmaster-completed",
        JSON.stringify(completed)
    );

    updateDashboard();
}

// Aktualizacja statystyk
function updateDashboard() {
    const count = completed.length;
    const percent = Math.round((count / totalLessons) * 100);

    document.querySelector("#completed-count").textContent = count;
    document.querySelector("#total-count").textContent = totalLessons;
    document.querySelector("#progress-percent").textContent = percent + "%";
    document.querySelector("#progress-label").textContent =
        `${count} / ${totalLessons}`;

    document.querySelector("#progress-bar").style.width = percent + "%";
}

// Tworzenie kart lekcji
function renderLessons(category, targetId) {
    const container = document.querySelector("#" + targetId);

    container.innerHTML = "";

    lessons[category].forEach((lesson) => {
        const card = document.createElement("article");
        card.className = "lesson-card";

        const isDone = completed.includes(lesson.id);

        card.innerHTML = `
            <span class="eyebrow">${category.toUpperCase()} / LEKCJA</span>
            <h3>${lesson.title}</h3>
            <p><strong>Co robi?</strong> ${lesson.description}</p>
            <p><strong>Kiedy używać?</strong> ${lesson.usage}</p>
            <pre><code></code></pre>
            <div class="lesson-actions">
                <button class="copy-btn">Kopiuj kod</button>
                <button class="done-btn ${isDone ? "completed" : ""}">
                    ${isDone ? "✓ Opanowane" : "Oznacz jako opanowane"}
                </button>
            </div>
        `;

        // Wstawiamy kod jako tekst, aby HTML w przykładzie
        // nie został potraktowany jako prawdziwy element strony.
        card.querySelector("code").textContent = lesson.code;

        // Kopiowanie przykładu
        card.querySelector(".copy-btn").addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(lesson.code);
                card.querySelector(".copy-btn").textContent = "Skopiowano!";
            } catch {
                card.querySelector(".copy-btn").textContent =
                    "Zaznacz kod ręcznie";
            }
        });

        // Zmiana statusu lekcji
        card.querySelector(".done-btn").addEventListener("click", () => {
            if (completed.includes(lesson.id)) {
                completed = completed.filter(id => id !== lesson.id);
            } else {
                completed.push(lesson.id);
            }

            saveProgress();
            renderLessons(category, targetId);
        });

        container.appendChild(card);
    });
}

// Renderowanie wszystkich kategorii
renderLessons("php", "php-lessons");
renderLessons("javascript", "javascript-lessons");
renderLessons("html", "html-lessons");
renderLessons("css", "css-lessons");

// Przełączanie widoków
function showPage(pageId) {
    pages.forEach(page => page.classList.remove("active-page"));

    const selected = document.querySelector("#" + pageId);

    if (selected) {
        selected.classList.add("active-page");
    }

    navButtons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageId
        );
    });

    const titles = {
        dashboard: "Dashboard",
        php: "PHP",
        javascript: "JavaScript",
        html: "HTML",
        css: "CSS",
        practice: "Laboratorium"
    };

    pageTitle.textContent = titles[pageId] || "Wyniki wyszukiwania";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Obsługa menu
navButtons.forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.dataset.page);
    });
});

// Przyciski prowadzące do lekcji
document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.dataset.go);
    });
});

// Dark mode
const themeButton = document.querySelector("#theme-toggle");

function loadTheme() {
    const savedTheme = localStorage.getItem("devmaster-theme");

    if (savedTheme === "light") {
        document.body.classList.add("light");
        themeButton.textContent = "☀";
    }
}

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("light");

    const isLight = document.body.classList.contains("light");

    localStorage.setItem(
        "devmaster-theme",
        isLight ? "light" : "dark"
    );

    themeButton.textContent = isLight ? "☀" : "☾";
});

loadTheme();

// Wyszukiwarka
const searchInput = document.querySelector("#search");

searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        searchLessons(searchInput.value);
    }
});

function searchLessons(query) {
    const phrase = query.trim().toLowerCase();

    if (!phrase) return;

    const results = [];

    Object.entries(lessons).forEach(([category, group]) => {
        group.forEach(lesson => {
            const content = (
                lesson.title + " " +
                lesson.description + " " +
                lesson.usage + " " +
                lesson.code
            ).toLowerCase();

            if (content.includes(phrase)) {
                results.push({ ...lesson, category });
            }
        });
    });

    const container = document.querySelector("#search-list");
    container.innerHTML = "";

    document.querySelector("#search-description").textContent =
        `Znaleziono ${results.length} wyników dla: "${query}"`;

    results.forEach(lesson => {
        const card = document.createElement("article");
        card.className = "lesson-card";

        const heading = document.createElement("h3");
        heading.textContent = lesson.title;

        const category = document.createElement("p");
        category.textContent = "Kategoria: " + lesson.category.toUpperCase();

        const description = document.createElement("p");
        description.textContent = lesson.description;

        const code = document.createElement("pre");
        const codeElement = document.createElement("code");
        codeElement.textContent = lesson.code;
        code.appendChild(codeElement);

        card.append(heading, category, description, code);
        container.appendChild(card);
    });

    if (results.length === 0) {
        container.textContent = "Nie znaleziono pasujących lekcji.";
    }

    showPage("search-results");
}

// Laboratorium - licznik
let counter = 0;

const counterDisplay = document.querySelector("#counter");

document.querySelector("#add-counter").addEventListener("click", () => {
    counter++;
    counterDisplay.textContent = counter;
});

document.querySelector("#reset-counter").addEventListener("click", () => {
    counter = 0;
    counterDisplay.textContent = counter;
});

// Laboratorium - podgląd tekstu
document.querySelector("#live-input").addEventListener("input", (event) => {
    const result = document.querySelector("#live-result");

    result.textContent = event.target.value || "Tutaj pojawi się tekst.";
});

// Laboratorium - warunek
document.querySelector("#check-age").addEventListener("click", () => {
    const value = document.querySelector("#age-input").value;
    const result = document.querySelector("#age-result");

    if (value === "") {
        result.textContent = "Najpierw wpisz liczbę.";
        return;
    }

    result.textContent = Number(value) >= 18
        ? "Liczba jest większa lub równa 18."
        : "Liczba jest mniejsza niż 18.";
});

// Uruchomienie dashboardu
updateDashboard();
