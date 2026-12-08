// Conținutul lecțiilor – sintetizat din slide-urile cursului POO (Cursurile 2–11)
// Fiecare secțiune: t = titlu, p = text (HTML), code = cod C++, tip/warn = observații
window.COURSES = [
{
  id: "c2", nr: 2, icon: "🧩",
  title: "Particularități C++ și TAD",
  subtitle: "Referințe, new/delete, inline, supraîncărcare, ::, tipuri abstracte de date",
  sections: [
    { t: "Tipul referință",
      p: "O referință este un <b>sinonim</b> (alt nume) pentru o variabilă existentă. Este folosită în special pentru <b>transmiterea parametrilor prin adresă</b>. Orice modificare făcută prin referință se reflectă în variabilă și invers.",
      code: `int var;
int &ref = var;   // ref și var desemnează ACEEAȘI zonă de memorie
var = 2;          // și ref are valoarea 2
ref = 3;          // și var are valoarea 3` },
    { t: "Operatorii new și delete",
      p: "Alocă / eliberează memorie în zona <b>heap</b>. Există mai multe variante de alocare:",
      code: `int *p = new int;          // V1: alocare simplă
*p = 100;
int &ref = *new int;       // V2: alocare prin referință
int *q = new int(100);     // V3: alocare + inițializare
int &r = *new int(100);    // V4: referință + inițializare
int *ptab = new int[100];  // V5: tablou (100 * sizeof(int) octeți)

delete p;       // pentru p = new <tip>;
delete[] ptab;  // pentru p = new <tip>[n];`,
      tip: "În slide apare forma veche <code>delete [n] p</code>; în C++ standard se scrie <code>delete[] p</code>." },
    { t: "Funcții inline",
      p: "Pentru o funcție <code>inline</code>, compilatorul înlocuiește apelul cu corpul funcției (fără mecanismul de apel). Se folosesc pentru funcții <b>scurte și simple</b>.",
      code: `inline int patrat(int a) {
    return a * a;
}
// cout << patrat(x);  -> apelul este expandat în loc` },
    { t: "Supraîncărcarea funcțiilor",
      p: "Spre deosebire de C, C++ permite <b>mai multe funcții cu același nume</b>, dacă diferă <b>numărul și/sau tipul parametrilor</b>. Compilatorul alege varianta potrivită după argumente.",
      code: `void citire(int nr);
void citire(double nr);
void citire(Complex *pz);

int desenarePunct(int x, int y);
int desenarePunct(int x, int y, long culoare);` },
    { t: "Operatorul de rezoluție ::",
      p: "Permite accesarea unei <b>variabile globale</b> care a fost redefinită local (ascunsă de o variabilă locală cu același nume). Tot el se folosește pentru a defini metodele în afara clasei: <code>NumeClasa::metoda</code>.",
      code: `int x;              // global
void functie() {
    int x;          // local – ascunde globalul
    x = 2;          // variabila locală
    ::x = 2;        // variabila globală
}` },
    { t: "Tipuri de date: predefinite, utilizator, TAD",
      p: "<ul><li><b>Predefinite</b>: int, float, double, char…</li><li><b>Definite de utilizator</b>: <code>typedef struct {...} Complex;</code></li><li><b>Tip Abstract de Date (TAD)</b> = <b>reprezentare + operații</b>. Se apropie de tipurile predefinite: datele vin împreună cu operațiile specifice lor.</li></ul>Problema: pentru un tip utilizator, compilatorul nu cunoaște <code>z1+z2</code>; operațiile trebuie scrise explicit ca funcții (<code>adunaComplex</code>, <code>suma</code>…).",
      code: `typedef struct { double p_real, p_imag; } complex;
complex citire(void);
void afisare(complex);
complex suma(complex, complex);` },
    { t: "TAD prin struct – dezavantaje",
      p: "Se pot pune prototipurile funcțiilor în <code>struct</code> (date membre + funcții membre), dar legătura este <b>doar formală</b>: datele pot fi modificate și de alte funcții, din exterior → <b>datele nu sunt protejate</b>.<br>Remedieri: <b>I.</b> modificatori de protecție (date private, operații public); <b>II. (cea mai bună)</b> înlocuirea <code>struct</code> cu <code>class</code>.",
      code: `struct Complex {
    void setRe(int x);
    void afisare();
    int Re, Im;      // implicit PUBLIC în struct
};
Complex z;
z.Re = 0;            // permis -> date neprotejate` },
    { t: "TAD prin class",
      p: "În <code>class</code> membrii sunt <b>implicit private</b>. <b>Regulă:</b> accesul la datele membre ale unui TAD introdus prin class este posibil <b>doar prin funcțiile membre</b>. Metodele se pot defini în corpul clasei sau în afara ei, cu <code>NumeClasa::</code>.",
      code: `class Complex {
    int Re, Im;               // implicit private
public:
    void Initializare(int Re = 0, int Im = 0);
    void setRe(int x) { Re = x; }   // definită în clasă
    void afisare();
};
void Complex::afisare() {          // definită în afara clasei
    printf("%d+i%d", Re, Im);
}
Complex z;
z.afisare();   // corect
z.Re = 0;      // EROARE: Re este private` },
    { t: "Abstractizarea datelor ≠ POO",
      p: "Programarea prin abstractizarea datelor (stil bazat pe TAD-uri) <b>nu</b> este POO: cu <code>struct</code> datele nu sunt protejate și <b>nu se pot implementa ierarhii</b> între TAD-uri.<br><br><b>POO</b> = paradigmă în care <b>programele sunt mulțimi de obiecte care cooperează</b>, <b>obiectele sunt instanțe ale claselor</b>, iar <b>clasele fac parte dintr-o ierarhie</b> și sunt corelate prin <b>moștenire</b>.<br>Clasa = implementare a unui TAD + <b>protecția datelor</b>. Obiectul = instanță a clasei: <b>atribute</b> (starea) + <b>metode</b> (comportamentul).",
      tip: "Noțiunile cheie ale POO: obiect, clasă, moștenire." }
  ]
},
{
  id: "c3", nr: 3, icon: "🏗️",
  title: "Clase, obiecte și constructori",
  subtitle: "Modificatori de acces, membri, pointerul this, durata de viață, constructori",
  sections: [
    { t: "Clasa – definiție și sintaxă",
      p: "O <b>clasă</b> reprezintă un TAD în care <b>protecția datelor este asigurată</b>. Identificarea claselor are loc în etapa de analiză (abstractizare). Ex.: Rațional, Student, Complex.",
      code: `class NumeClasa {
  [ModProtectie:] ListaMembri
  [ModProtectie:] ListaMembri
};
// ModProtectie ::= private | protected | public` },
    { t: "Modurile de protecție",
      p: "<ul><li><b>private</b> – nu pot fi accesate din afara clasei. <b>Implicit</b> membrii sunt private.</li><li><b>protected</b> – nu pot fi accesate din afara clasei, <b>cu excepția claselor derivate</b>.</li><li><b>public</b> – accesibile din afara clasei.</li></ul>Zona de influență a unui modificator începe după <code>:</code> și ține până la următorul modificator sau până la sfârșitul clasei." },
    { t: "Date membre",
      p: "Specifică reprezentarea (structura). Valorile lor definesc <b>starea obiectului</b>. Pot fi de orice tip predefinit sau utilizator, <b>mai puțin tipul clasei în care se declară</b> – dar pot fi <b>pointer sau referință</b> la acea clasă.",
      code: `class Nod {
    Nod *urm;    // corect
    Nod &ref;    // corect
    Nod ob;      // EROARE – tip incomplet
};` },
    { t: "Funcții membre (metode)",
      p: "Formează <b>interfața clasei</b>. Metodele <b>definite în corpul clasei sunt implicit inline</b> (deci trebuie să fie simple). Cele definite în afară se califică: <code>NumeClasa::NumeFunctie</code>.<br><br>Categorii de metode:<ul><li><b>Constructori</b> – creează instanțe (pot fi mai mulți).</li><li><b>Destructori</b> – distrug instanța.</li><li><b>Selectori</b> – <b>nu modifică</b> starea obiectului.</li><li><b>Modificatori</b> – <b>alterează</b> starea obiectului.</li></ul>" },
    { t: "Obiectul",
      p: "Obiectul este o <b>instanță a unei clase</b>. Are: <b>nume</b> (identificator), <b>atribute</b> (valorile lor = starea) și <b>metode</b> (comportamentul).<br>La instanțiere: datele membre se alocă <b>distinct pentru fiecare obiect</b> (excepție: datele statice), iar funcțiile membre există <b>într-un singur exemplar</b>.",
      code: `Rational q;          // se apelează automat un constructor
q.citire();          // acces prin obiect: operatorul .
Rational *pq = &q;
pq->afisare();       // acces prin pointer: operatorul ->` },
    { t: "Pointerul this",
      p: "La apelul unei metode compilatorul transmite un parametru implicit: <code>this</code> = <b>adresa obiectului pentru care s-a apelat metoda</b>. Atributele nenumite explicit într-o metodă înseamnă <code>this-&gt;Re</code>, <code>this-&gt;Im</code>.<br>Declarația implicită: <code>Complex *const this;</code> – <b>nu poate fi modificat</b> și <b>nu există în funcțiile statice</b>.",
      code: `void Complex::AddComplex(Complex *z1, Complex *z2) {
    Re = z1->Re + z2->Re;   // this->Re
    Im = z1->Im + z2->Im;   // this->Im
}
Complex z3;
z3.AddComplex(&z1, &z2);    // this == &z3
// pz->AddComplex(...)     -> this == pz` },
    { t: "Durata de viață a obiectelor",
      p: "<ul><li><b>Statică</b> – pe toată execuția programului (globale, <code>static</code>). Membrii neinițializați au implicit <b>valoarea 0</b>.</li><li><b>Locală (automatică)</b> – pe stivă, de la declarație până la sfârșitul blocului. Valoare implicită <b>nedefinită</b>.</li><li><b>Dinamică</b> – în heap, gestionată de programator cu <code>new</code>/<code>delete</code> (sau malloc/free). Valoare implicită <b>nedefinită</b>.</li></ul>Datele membre <b>statice</b> se inițializează <b>în afara constructorilor</b> (există într-un singur exemplar)." },
    { t: "Constructorul",
      p: "Funcție membră prin care se <b>creează o instanță</b>: <b>creare = alocare + (inițializare)</b>. Are <b>același nume cu clasa</b>, o clasă poate avea <b>mai mulți constructori</b> (supraîncărcare). Se apelează <b>automat</b> la instanțiere.",
      code: `class Complex {
    float Re, Im;
public:
    Complex(float a, float b);
};
Complex::Complex(float a, float b) { Re = a; Im = b; }

Complex z(2, 3);   // apel constructor
Complex z2;        // EROARE: nu există constructor fără parametri` },
    { t: "Regulile constructorilor",
      p: "<ol><li>Numele coincide cu numele clasei.</li><li><b>Nu se specifică tip returnat</b> (nici void).</li><li>Nu pot fi folosiți <b>pointeri către constructori</b>.</li><li>Constructorii <b>nu se moștenesc</b>.</li><li>Pot avea parametri; o clasă poate avea mai mulți. <b>Nu pot primi ca parametru o instanță a clasei</b> (prin valoare), ci doar <b>pointer sau referință</b>.</li><li>În general <b>nu se apelează explicit</b>.</li></ol>De regulă se află în zona <code>public</code>. Orice clasă ar trebui să aibă minim: <b>constructorul implicit</b> și <b>constructorul de copiere</b>. Alegerea constructorului se face după lista de parametri." },
    { t: "Constructorul implicit",
      p: "Este constructorul <b>fără parametri</b>. Dacă nu se definește <b>niciun</b> constructor, compilatorul îl generează automat. <b>Dacă definești un constructor cu parametri, compilatorul NU mai generează constructorul implicit</b> → <code>Complex c;</code> dă eroare.",
      code: `class Complex {
    float Re, Im;
public:
    Complex() {}                        // constructor vid
    Complex(float a, float b) { Re = a; Im = b; }
};
Complex a(1, 2);   // 1 + 2i
Complex c;         // acum corect (constructorul vid)` },
    { t: "Parametri impliciți și ambiguități",
      p: "Parametrii impliciți se dau în lista formală: <code>Tip nume = valoare</code>.<br><b>Atenție:</b> dacă clasa are constructor implicit, nu poate avea și un constructor cu <b>toți</b> parametrii impliciți → <b>ambiguitate</b> la <code>Complex z;</code>.",
      code: `Complex(float a, float b = 0) { Re = a; Im = b; }
Complex z1(1, 2);   // 1 + 2i
Complex z2(1);      // 1 + 0i (b = 0)

Complex(float a = 0, float b = 0);
Complex();
Complex z;          // AMBIGUU – care se apelează?` },
    { t: "Constructorul vid și apelul explicit",
      p: "<b>Constructorul vid</b> <code>Complex(){}</code> simulează constructorul implicit și e util când există deja un constructor cu parametri (obiectul rămâne neinițializat).<br><b>Apelul explicit</b> (foarte rar): crearea unui obiect anonim inițializat, copiat apoi în alt obiect.",
      code: `Complex z = Complex(-4, 5);  // apel explicit
Complex w(-4, 5);            // varianta evidentă` }
  ]
},
{
  id: "c4", nr: 4, icon: "📋",
  title: "Copiere, destructor și const",
  subtitle: "Constructorul de copiere, copiere superficială vs. adâncă, destructorul, elemente const",
  sections: [
    { t: "Constructorul de copiere",
      p: "Antet: <code>NumeClasa(const NumeClasa &ref)</code>. Se apelează când un obiect <b>este creat și inițializat cu alt obiect</b> de același tip, și la <b>transmiterea obiectelor ca parametri prin valoare</b>.",
      code: `class Complex {
    float Re, Im;
public:
    Complex() {}
    Complex(float a, float b) { Re = a; Im = b; }
    Complex(const Complex &z) { Re = z.Re; Im = z.Im; }  // copiere
};
Complex z1(4, 3);
Complex z2 = z1;   // constructor de copiere
Complex z3(z1);    // constructor de copiere`,
      tip: "<code>z2 = z1;</code> între obiecte DEJA create NU apelează constructorul de copiere, ci <b>operatorul =</b>!" },
    { t: "Copiere superficială vs. adâncă",
      p: "Dacă nu definești constructor de copiere, compilatorul generează unul care copiază <b>membru cu membru (bit cu bit)</b> – copiere <b>superficială</b>. Pentru atribute <b>pointer</b> se copiază doar <b>adresa</b>, nu datele → două obiecte indică aceeași zonă.<br>Consecințe: la distrugere zona se <b>eliberează de 2 ori</b> (eroare), iar modificarea unui obiect îl afectează pe celălalt.<br>Soluția: constructor de copiere care <b>alocă memorie nouă</b> și copiază valorile (copiere <b>adâncă</b>).",
      code: `class Persoana {
    int cod;
    char *nume;
public:
    Persoana(const Persoana &p) {
        cod = p.cod;
        nume = new char[strlen(p.nume) + 1];  // zonă NOUĂ
        strcpy(nume, p.nume);
    }
};`,
      warn: "Regulă practică: dacă o clasă are atribute pointer spre memorie alocată dinamic, definește constructorul de copiere, operatorul = și destructorul." },
    { t: "Destructorul",
      p: "Funcție membră cu acțiune <b>inversă constructorului</b>. Sintaxă: <code>~NumeClasa();</code> (în afara clasei: <code>NumeClasa::~NumeClasa(){}</code>). <b>Fiecare clasă are un singur destructor</b>; dacă lipsește, compilatorul îl generează.<ul><li>Obiecte globale: destructorul se apelează automat la ieșirea din <code>main</code> → destructorul <b>nu trebuie să apeleze exit</b>.</li><li>Obiecte dinamice: <b>nu se distrug automat</b> – programatorul folosește <code>delete</code>.</li></ul>",
      code: `Complex *pz = new Complex(1, 1);  // creare obiect dinamic
delete pz;                        // apel destructor + eliberare` },
    { t: "const pentru date și pointeri",
      p: "<code>const int varstaMajorat = 18;</code> – orice atribuire ulterioară dă eroare.<br>Pentru pointeri contează <b>poziția</b> lui const:",
      code: `const char *nume = "malina";     // pointer spre dată CONSTANTĂ
*nume = 'M';                     // EROARE (datele nu se modifică)
nume = alt;                      // OK (pointerul se poate muta)

char * const psir = buffer;      // pointer CONSTANT spre dată neconstantă
psir = alt;                      // EROARE
*psir = 'M';                     // OK

const char * const p = "malina"; // pointer constant spre dată constantă
// nici adresa, nici datele nu se pot modifica`,
      tip: "Citește de la dreapta la stânga: <code>char * const p</code> = „p este un pointer constant spre char”." },
    { t: "Referința constantă în constructorul de copiere",
      p: "<code>NumeClasa(const NumeClasa &ref)</code>: <b>referința</b> evită copierea (ar fi recursiv infinit prin valoare), iar <b>const</b> garantează că obiectul sursă nu este modificat și permite copierea din obiecte constante/temporare." },
    { t: "Date membre const",
      p: "O dată membră <code>const</code> este constantă <b>pe durata vieții fiecărui obiect</b>, dar poate avea <b>valori diferite</b> pentru obiecte diferite (ex.: CNP). Se inițializează <b>obligatoriu prin lista de inițializare</b> a constructorului.<br>Pentru o valoare <b>comună tuturor obiectelor</b> se folosește <code>static</code>, nu const.",
      code: `class Persoana {
    const int CNP;
public:
    Persoana(int c) : CNP(c) {}    // lista de inițializare
};
Persoana p1(123), p2(456);         // CNP diferite, dar fiecare constant` },
    { t: "Funcții și obiecte const",
      p: "Obiect constant: <code>const Complex z(1,1);</code>. Pe un obiect const se pot apela <b>doar funcții membre const</b> (cu excepția constructorilor și destructorului).<br><code>tip f(params) const;</code> → funcție care nu modifică obiectul.<br><code>const tip f(params);</code> → funcție care <b>returnează</b> o dată constantă (altă semnificație!).",
      code: `class Complex {
    float Re, Im;
public:
    float getRe() const { return Re; }  // selector const
    void setRe(float x) { Re = x; }     // modificator
};
const Complex z(1, 1);
z.getRe();   // OK
z.setRe(2);  // EROARE: metodă ne-const pe obiect const` }
  ]
},
{
  id: "c5", nr: 5, icon: "⚙️",
  title: "Static, friend și supraîncărcarea operatorilor",
  subtitle: "Membri statici, funcții și clase prietene, operator +, -, =, []",
  sections: [
    { t: "Date membre statice",
      p: "Declarate cu <code>static</code>. <b>Nu aparțin fiecărui obiect</b>, ci există într-un <b>singur exemplar comun</b> tuturor obiectelor clasei (partajat). Alternativa – o variabilă globală – nu oferă protecție.<br>Se <b>declară în clasă</b> și se <b>definesc în afara clasei</b> (o singură dată).",
      code: `class Persoana {
    static int VarstaMajorat;          // declarare
};
int Persoana::VarstaMajorat = 18;      // definire (inițializare)
int Persoana::VarstaMajorat = 21;      // EROARE – redefinire` },
    { t: "Funcții membre statice",
      p: "Acționează asupra clasei <b>ca întreg</b>, nu asupra unui obiect anume. Apel: <code>obiect.f()</code>, <code>ptr-&gt;f()</code> sau <b>stand-alone</b> <code>NumeClasa::f()</code>.<br><b>Important:</b> o funcție statică poate accesa <b>doar date statice</b> și poate apela <b>doar alte funcții statice</b>, deoarece <b>nu are pointerul this</b>.",
      code: `class Familie {
    static int nrMembri;
public:
    Familie() { nrMembri++; }          // fiecare obiect nou crește contorul
    static int getNr() { return nrMembri; }
};
int Familie::nrMembri = 0;

Familie m1, m2, m3;                    // nrMembri == 3
int n = Familie::getNr();              // apel fără obiect` },
    { t: "Funcții friend globale",
      p: "O funcție externă care trebuie să opereze pe datele private ale clasei poate fi declarată <b>prietenă</b> (<code>friend</code>) în corpul clasei. Este o soluție de compromis: încapsulare mai puțin rigidă, fără a rescrie codul.",
      code: `class Punct {
    int x, y;
public:
    Punct(int a = 0, int b = 0) { x = a; y = b; }
    friend Punct Mijloc(Punct, Punct);   // declarație friend
};
Punct Mijloc(Punct p1, Punct p2) {       // funcție GLOBALĂ
    return Punct((p1.x + p2.x) / 2, (p1.y + p2.y) / 2);  // acces permis
}` },
    { t: "Metode friend (ale altor clase)",
      p: "Sintaxă: <code>friend tip ClasaA::Metoda(params);</code> – declarația se pune în clasa ale cărei date sunt accesate. Ordinea contează: clasa care conține metoda trebuie definită întâi (cu declarație anticipată a celeilalte clase și pointer spre ea), iar metoda se definește după ambele clase.",
      code: `class Punct;                       // declarare anticipată
class Cerc {
    Punct *centru;                 // pointer (Punct încă incomplet)
    int raza;
public:
    void AfisareCoordCentru();     // doar prototip
};
class Punct {
    int x, y;
public:
    friend void Cerc::AfisareCoordCentru();
};
void Cerc::AfisareCoordCentru() {  // definită după Punct
    printf("%d,%d", centru->x, centru->y);   // accesibile
}` },
    { t: "Clase friend",
      p: "<code>friend class A;</code> în clasa B → <b>toate metodele lui A</b> pot accesa membrii privați ai lui B.<br>Proprietățile relației de prietenie:<ul><li><b>nu este reflexivă/simetrică</b> (A prietenă lui B ≠ B prietenă lui A);</li><li><b>nu este tranzitivă</b>;</li><li><b>nu se moștenește</b>.</li></ul>",
      code: `class Segment;
class Punct {
    int x, y;
public:
    friend class Segment;   // Segment are acces la x, y
};` },
    { t: "Supraîncărcarea operatorilor – principii",
      p: "Nu se pot defini operatori noi, dar se pot <b>supraîncărca</b> cei existenți. Funcția se numește <code>operator&lt;simbol&gt;</code>.<ul><li><b>Funcție membră</b>: număr de parametri = <b>aritatea − 1</b> (primul operand e obiectul curent, <code>this</code>).</li><li><b>Funcție globală (friend)</b>: număr de parametri = <b>aritatea</b>.</li></ul>Nu pot fi supraîncărcați: <code>.</code> , <code>::</code> , <code>?:</code> (și sizeof, .*).",
      code: `class Complex {
    float Re, Im;
public:
    Complex(float r = 0, float i = 0) { Re = r; Im = i; }
    Complex operator+(const Complex &z);                    // membru: 1 param
    friend Complex operator-(const Complex&, const Complex&); // friend: 2 param
};
Complex Complex::operator+(const Complex &z) {
    return Complex(Re + z.Re, Im + z.Im);
}
Complex operator-(const Complex &a, const Complex &b) {
    return Complex(a.Re - b.Re, a.Im - b.Im);
}
// c = a + b;  <=>  c = a.operator+(b);
// c = a - b;  <=>  c = operator-(a, b);` },
    { t: "Membru sau friend?",
      p: "Cu funcție membră, <b>primul operand este obligatoriu obiectul curent</b>. Deci <code>z + x</code> (Complex + float) merge ca membru, dar <code>x + z</code> (float + Complex) <b>nu</b> – ar însemna <code>x.operator+(z)</code>, imposibil pentru float.<br><b>Răspuns:</b> dacă primul operand poate fi de alt tip decât clasa (operanzi inversați), se folosește <b>funcția friend</b>.",
      code: `friend Complex operator+(float x, const Complex &z);  // permite x + z` },
    { t: "Problema atribuirii – de ce operator=",
      p: "<code>Cuvant cuv2 = cuv;</code> → <b>inițializare</b> → constructorul de copiere.<br><code>cuv2 = cuv;</code> (cuv2 există deja) → <b>atribuire</b> → copiere implicită bit cu bit: <code>cuv2.psir = cuv.psir</code> → zona alocată inițial pentru cuv2 se <b>pierde</b> (memory leak) și aceeași zonă va fi eliberată de 2 ori. Constructorul de copiere <b>nu ajută</b> aici; trebuie supraîncărcat <b>operatorul =</b>." },
    { t: "Supraîncărcarea operatorului =",
      p: "Reguli: <ul><li>doar prin <b>funcții membre nestatice</b>;</li><li>operanzii se transferă prin <b>referință</b> (sau pointer);</li><li>operandul stâng trebuie <b>„curățat”</b> (eliberată memoria) înainte de copiere;</li><li>se verifică <b>auto-atribuirea</b> (<code>this != &amp;sursa</code>);</li><li>returnează <b>referință la obiectul curent</b> (<code>*this</code>) → permite <code>a = b = c</code> și evită o copie.</li></ul>",
      code: `Cuvant& Cuvant::operator=(const Cuvant &dr) {
    if (this != &dr) {               // auto-atribuire?
        delete[] psir;               // curățare operand stâng
        lg = dr.lg;
        psir = new char[lg + 1];     // copiere adâncă
        strcpy(psir, dr.psir);
    }
    return *this;                    // pentru a = b = c
}`,
      warn: "În slide, <code>return *this;</code> apare doar în interiorul lui <code>if</code> – corect este ca return-ul să fie executat în toate cazurile." },
    { t: "Supraîncărcarea operatorului []",
      p: "Operator binar de indexare. Antet: <code>tip& operator[](int i)</code>. Returnează <b>referință</b> pentru ca <code>obiect[i]</code> să poată fi <b>lvalue</b> (să apară în stânga lui =).",
      code: `class Vector {
    float tab[10];
public:
    float& operator[](int i) { return tab[i]; }
};
Vector a;
a[3] = 2.5;              // posibil datorită referinței
float v = a[3];          // a.operator[](3)` }
  ]
},
{
  id: "c6", nr: 6, icon: "🔧",
  title: "Operatori speciali",
  subtitle: "Operatorii ->, (), ++/-- (pre și post), new/delete; exemplu complet clasa sir",
  sections: [
    { t: "Operatorul -> (smart pointers)",
      p: "Permite sintaxa <code>obiect-&gt;membru</code> chiar dacă <code>obiect</code> nu e pointer. Reguli: <b>doar funcție membră</b>, returnează <b>pointer la clasă</b>. Obiectele cu -&gt; supraîncărcat se numesc <b>smart pointers</b> (simulează pointerii și gestionează memoria „inteligent”). Util pentru <b>iteratori</b> (traversarea unei colecții fără acces la implementarea ei).",
      code: `class Om {
    int chemat = 0;
public:
    Om* operator->() { chemat++; return this; }
    void Input() {}
};
Om cineva;
cineva->Input();   // chemat == 1

class Smart {
    Multime *p;
public:
    Smart(Multime *q = NULL) : p(q) {}
    Multime* operator->() {
        if (!p) cout << "eroare";
        return p;
    }
};` },
    { t: "Operatorul ()",
      p: "Poate avea <b>oricâți parametri, de orice tip</b>. Antet: <code>tip operator()(lista)</code>. Folosit preponderent pentru <b>accesul la elementele unei matrice</b>.",
      code: `class Matrice {
    float tab[10][10];
    int linii, coloane;
public:
    float& operator()(int i, int j) { return tab[i][j]; }
    void operator()() {                  // fără parametri: matrice nulă
        for (int i = 0; i < linii; i++)
            for (int j = 0; j < coloane; j++) tab[i][j] = 0;
    }
};
Matrice A;
A(2, 3) = 4;    // A.operator()(2, 3)
A();            // anulează matricea` },
    { t: "Operatorii ++ și -- (pre / post)",
      p: "Se supraîncarcă prin funcții membre fără parametri. Pentru a distinge forma <b>postfixată</b>, se adaugă un <b>parametru convențional de tip int</b> (nefolosit).<ul><li>Preincrementare <code>++c</code>: incrementează și returnează obiectul modificat.</li><li>Postincrementare <code>c++</code>: salvează o copie, incrementează, <b>returnează copia veche</b>.</li></ul>",
      code: `class Ceas {
    int secunde;
public:
    Ceas(int s = 0) { secunde = s; }
    Ceas& operator++() {          // ++c  (PRE)
        ++secunde;
        return *this;
    }
    Ceas operator++(int) {        // c++  (POST) – int e doar marcaj
        Ceas temp = *this;        // salvare
        ++secunde;
        return temp;              // valoarea veche
    }
};
Ceas c(1200), c2;
c2 = c++;   // c2: 1200, c: 1201` },
    { t: "new și delete pentru obiecte",
      p: "<ul><li><code>new NumeClasa</code> – alocă și apelează <b>constructorul implicit</b>.</li><li><code>new NumeClasa(param)</code> – apelează constructorul cu parametri.</li><li><code>new NumeClasa[N]</code> – tablou; constructorul implicit se apelează de <b>N ori</b>.</li><li><code>delete p</code> – apelează destructorul; <code>delete[] p</code> – destructorul de N ori.</li></ul>" },
    { t: "Supraîncărcarea new / delete",
      p: "Utilă când vrei controlul asupra <b>mecanismului de alocare</b> (comportamentul operatorilor nu se schimbă; constructorii/destructorul se apelează automat în continuare).<ul><li>Se face prin funcții <b>statice</b> ale clasei.</li><li><code>void* operator new(size_t lungime)</code> – returnează pointer universal; <code>lungime</code> e calculată automat de compilator. <code>size_t</code> nu se poate înlocui cu unsigned în antet.</li><li><code>void operator delete(void *p)</code>.</li><li><code>::new NumeClasa</code> → operatorul new <b>global</b>, standard.</li><li>Varianta supraîncărcată <b>nu</b> se folosește pentru tablouri de obiecte (acolo se folosesc cei standard).</li></ul>",
      code: `class Obiect {
public:
    static void* operator new(size_t n) {
        cout << "aloc " << n << " octeti\\n";
        return ::operator new(n);
    }
    static void operator delete(void *p) {
        ::operator delete(p);
    }
};` },
    { t: "Exemplu complet: clasa sir",
      p: "Clasa care gestionează memorie dinamică are nevoie de: constructori, <b>constructor de copiere</b>, <b>operator=</b>, <b>destructor</b>. Operatorul + concatenează.",
      code: `class sir {
    int lung;
    char *psir;
public:
    sir(const char *s) {
        lung = strlen(s);
        psir = new char[lung + 1];
        strcpy(psir, s);
    }
    sir(int l = 100) { lung = l; psir = new char[lung + 1]; *psir = '\\0'; }
    sir(const sir &s) {
        lung = s.lung;
        psir = new char[lung + 1];
        strcpy(psir, s.psir);
    }
    sir& operator=(const sir &s) {
        if (this != &s) {
            delete[] psir;
            lung = s.lung;
            psir = new char[lung + 1];
            strcpy(psir, s.psir);
        }
        return *this;
    }
    sir operator+(const sir &s) {
        sir aux(lung + s.lung);
        strcpy(aux.psir, psir);
        strcat(aux.psir, s.psir);
        return aux;
    }
    ~sir() { delete[] psir; }
};` }
  ]
},
{
  id: "c7", nr: 7, icon: "🔄",
  title: "Conversii și relații de asociere",
  subtitle: "Conversii implicite/explicite/utilizator, UML, asociere simplă/multiplă, implementare",
  sections: [
    { t: "Conversii implicite (tipuri predefinite)",
      p: "Realizate automat de compilator:<ol><li><b>Operatori binari cu operanzi de tipuri diferite</b>: operandul de tip <b>inferior</b> se convertește la tipul <b>superior</b> (<code>a + n</code>: int → double). <b>Excepție: operatorul =</b> – operandul drept se convertește la tipul celui stâng.</li><li><b>Parametri efectivi ≠ parametri formali</b>: efectivul se convertește la tipul formalului (pot apărea <b>trunchieri</b>).</li><li><b>Valoarea returnată</b> se convertește la tipul din antetul funcției.</li></ol>" },
    { t: "Conversii explicite (cast)",
      p: "Prin operatorul de forțare a tipului: <code>(TipNou) operand</code> sau <code>TipNou(operand)</code>.",
      code: `int a = 1, b = 2;
a / b;            // 0 – împărțire întreagă
(double) a / b;   // 0.5: a -> double, apoi b -> double implicit` },
    { t: "Conversii utilizator – clasificare",
      p: "Pentru TAD-uri nu există reguli automate; trebuie definite. Necesare când operatorul se aplică pe obiecte de clase diferite sau pe obiect + tip predefinit.<table class='tbl'><tr><th>Din</th><th>În</th><th>Tip</th><th>Mecanism</th></tr><tr><td>predefinit</td><td>TAD</td><td>implicită</td><td>constructor</td></tr><tr><td>TAD</td><td>predefinit</td><td>explicită</td><td>operator de conversie</td></tr><tr><td>TAD</td><td>TAD</td><td>implicită / explicită</td><td>constructor sau operator</td></tr></table>" },
    { t: "Predefinit → TAD (prin constructor)",
      p: "Un constructor cu un singur parametru (sau cu restul impliciți) face conversia. Pentru <code>z + a</code>: se creează un obiect temporar <code>Complex(a, 0)</code>. Pentru <code>a + z</code> e nevoie în plus de <b>operator+ friend</b>.",
      code: `class Complex {
    double Re, Im;
public:
    Complex(double a = 0, double b = 0) { Re = a; Im = b; }
    friend Complex operator+(Complex z1, Complex z2) {
        return Complex(z1.Re + z2.Re, z1.Im + z2.Im);
    }
};
Complex z(1, 2);
double a = 3;
z + a;   // a -> Complex(3, 0)
a + z;   // funcționează doar pentru că operator+ e friend` },
    { t: "TAD → predefinit (operator de conversie)",
      p: "Se definește <code>operator tipPredefinit()</code> – operator unar, metodă fără parametri și <b>fără tip returnat în antet</b>.",
      code: `class Rational {
    int m, n;
public:
    Rational(int vm, int vn) { m = vm; n = vn; }
    operator double() { return (double) m / n; }
};
Rational q(1, 2);
double x = q;   // x = 0.5`,
      warn: "Slide-ul scrie <code>return (m/n);</code> – cu m, n întregi rezultatul ar fi 0, nu 0.5! Trebuie cast: <code>(double)m/n</code>." },
    { t: "TAD → TAD",
      p: "<b>Implicit, prin constructor</b>: clasa destinație are un constructor cu parametru de tipul clasei sursă.<br><b>Explicit, prin operator</b>: clasa sursă definește <code>operator ClasaDestinatie()</code>.",
      code: `// prin constructor (în ComplexAlgebric):
ComplexAlgebric::ComplexAlgebric(ComplexTrigonometric zt) {
    Re = zt.re();  Im = zt.im();      // r*cos(fi), r*sin(fi)
}
// prin operator (în ComplexTrigonometric):
ComplexTrigonometric::operator ComplexAlgebric() {
    return ComplexAlgebric(re(), im()); // obiect temporar
}
ComplexTrigonometric zt(1, 0);
ComplexAlgebric za;
za = zt;   // conversie automată => 1 + 0i` },
    { t: "Relații între clase și UML",
      p: "<b>UML</b> descrie structura sistemului prin clase și relații. În analiză: <b>substantivele → clase</b>, <b>verbele → relații</b>.<ul><li><b>Asociere</b> – orice verb diferit de „a fi” și „a avea” (Șofer <i>conduce</i> Mașină).</li><li><b>Agregare / compoziție</b> – verbul <b>„a avea”</b>.</li><li><b>Derivare</b> – verbul <b>„a fi”</b>.</li></ul>Simbolul de clasă: dreptunghi cu <b>nume</b>, zona de <b>atribute</b> (<code>Atribut: Tip</code>) și zona de <b>metode</b> (<code>Metoda(params): Tip</code>)." },
    { t: "Relația de asociere",
      p: "Definește <b>colaborarea</b> între clase. Obiecte <b>asociante</b> (subiectul: Profesor) și <b>asociate</b> (complementul: Disciplină).<br>Clasificare:<ol><li>după nr. de clase: <b>binară, ternară, n-ară</b>;</li><li>după nr. de obiecte asociate: <b>simplă</b> (Salariat ocupă un Post) sau <b>multiplă</b> (Profesor predă n Discipline);</li><li>după direcție: <b>unidirecțională</b> sau <b>bidirecțională</b>.</li></ol>Asocierea multiplă poate fi <b>ordonată</b> (listă, marcaj <code>{ordonat}</code>) sau neordonată (mulțime) și poate avea <b>restricții de calificare</b> (ex.: studiază disciplinele <i>dacă</i> are specializarea INFO)." },
    { t: "Implementarea asocierii",
      p: "<b>1. Prin pointeri</b> în clasa asociantă spre clasa asociată:<ul><li>asociere simplă: un atribut pointer + <b>relaxarea încapsulării</b> (date public, friend sau <b>extinderea interfeței</b> cu getteri);</li><li>asociere multiplă: mai mulți pointeri sau, pentru n mare, un <b>vector de pointeri</b>.</li></ul><b>2. Printr-o clasă nouă</b> care abstractizează relația – necesară când asocierea e <b>bidirecțională m:n</b> sau legătura are <b>proprietăți/operații proprii</b>.",
      code: `class salariat {
    int cod;
    post *p;                 // asociere simplă prin pointer
public:
    salariat(int c, post *po) { cod = c; p = po; }
    void tipSalar() { printf("%d", p->getSalar()); } // getter = extinderea interfeței
};

class CarteImprumutata {     // asociere m:n prin clasă nouă
    Client *client;
    Carte  *carte;
    DataCalend dataImprumut, dataRestituire; // atribute proprii relației
};` }
  ]
},
{
  id: "c8", nr: 8, icon: "🌳",
  title: "Agregare și derivare",
  subtitle: "Relația HasA, relația IsA, moștenire, protecție, constructori, conversii bază/derivată",
  sections: [
    { t: "Relația de agregare (HasA)",
      p: "Caz particular de asociere: <b>binară, unidirecțională, de tip 1:n</b>, corespunzătoare verbului <b>„a avea”</b>: Clasa A <b>are ca parte</b> Clasa B (Persoana are DataNașterii).<br><b>Implementare</b>: în clasa agregantă se adaugă un <b>atribut obiect</b> al clasei agregate, inițializat prin <b>lista de inițializare</b>.",
      code: `class Dreptunghi {
    Punct p1, p2;            // Dreptunghi ARE 2 puncte
public:
    Dreptunghi(int x1, int y1, int x2, int y2)
        : p1(x1, y1), p2(x2, y2) {}
};` },
    { t: "Tipuri de agregare",
      p: "<ul><li><b>Fixă</b> – numărul și tipul obiectelor agregate sunt fixe (Dreptunghi–2 Puncte, Persoana–DataNașterii).</li><li><b>Variabilă</b> – numărul și tipul obiectelor agregate variază (Mulțime cu un tablou de Elemente).</li><li><b>Recursivă</b> – obiectul agregat are același tip cu cel agregant; se implementează prin <b>pointer</b> la propria clasă (Salariat are un <code>Salariat *sef</code>).</li></ul>" },
    { t: "Relația de derivare (IsA)",
      p: "Pornind de la o clasă generală (<b>clasă de bază</b>), prin <b>derivare</b> se obțin clase noi (<b>derivate</b>) prin adăugarea de elemente specifice. Stă la baza <b>ierarhiilor de clase</b>. Verbul: <b>„a fi”</b> – „A este un B” (IsA), „A este un fel de B”.<br><b>Generalizare</b>: din clase specializate, eliminând elementele specifice, se obține clasa de bază (simplă sau multiplă).<br><b>Specializare</b>: procesul invers – adăugarea de elemente noi (simplă: Salariat ← Persoana; multiplă: Pătrat ← Romb și Dreptunghi).<br><b>Moștenirea</b>: mecanismul prin care obiectele claselor derivate păstrează elementele claselor de bază." },
    { t: "Sintaxa derivării",
      p: "Atributele bazei care trebuie folosite în derivată se pun <code>protected</code>.",
      code: `class Persoana {
protected:
    char *nume;
    int varsta;
public:
    void Afisare();
};
class Student : public Persoana {   // Student ESTE O Persoana
    int NrMatricol;                 // atribut de specializare
public:
    void AfisareStudent();
};
// class D : public B1, public B2, ... { };` },
    { t: "Protecția în clasele derivate",
      p: "<table class='tbl'><tr><th>Acces în bază</th><th>Derivare public</th><th>Derivare private</th></tr><tr><td>private</td><td>inaccesibil</td><td>inaccesibil</td></tr><tr><td>protected</td><td>protected</td><td>private</td></tr><tr><td>public</td><td>public</td><td>private</td></tr></table>Membrii <b>private</b> ai bazei nu sunt niciodată accesibili direct în derivată.",
      tip: "Derivarea <b>public</b> păstrează nivelul de acces; derivarea <b>private</b> face totul (accesibil) private." },
    { t: "Tranzitivitate",
      p: "Derivarea este <b>tranzitivă</b>: dacă C derivă din B și B derivă din A, atunci C derivă din A (Angajat → Persoana → Om ⇒ Angajat este un Om).",
      code: `class A { protected: int a; public: A(int aa) { a = aa; } };
class B : public A { protected: int b;
public: B(int bb, int aa) : A(aa) { b = bb; } };
class C : public B { int c;
public: C(int cc, int bb, int aa) : B(bb, aa) { c = cc; }
    void tip() { printf("%d %d %d", a, b, c); }  // toate accesibile
};` },
    { t: "Constructori și destructori la derivare",
      p: "<b>Constructorii, destructorii și elementele friend NU se moștenesc!</b><ul><li>La crearea unui obiect derivat: întâi <b>constructorii bazelor</b> (în ordinea din <b>lista de derivare</b>), apoi <b>constructorul derivatei</b>.</li><li>La distrugere: întâi <b>destructorul derivatei</b>, apoi destructorii bazelor, în <b>ordine inversă</b>.</li><li>Parametrii pentru bază se transmit prin antetul constructorului derivatei: <code>Derivata(lista) : Baza1(l1), ..., BazaN(lN)</code>. Ordinea scrierii aici <b>nu contează</b> – contează ordinea din lista de derivare.</li></ul>",
      code: `class Punct {
protected: int x, y;
public: Punct(int xx, int yy) { x = xx; y = yy; }
};
class Pixel : public Punct {
    int col;
public:
    Pixel(int xx, int yy, int cc) : Punct(xx, yy) { col = cc; }
};` },
    { t: "Conversii între derivată și bază",
      p: "<b>Derivată → bază: PERMIS</b> (<code>a = b;</code>) – „sursa acoperă destinația”: obiectul derivat conține tot ce are baza, plus ceva în plus.<br><b>Bază → derivată: NU</b> (<code>b = a;</code> – eroare), decât dacă derivata are un <b>constructor cu parametru de tipul bazei</b> (<code>B(A a)</code>).<br>O funcție cu parametru formal de tipul bazei poate fi apelată cu un obiect derivat.",
      code: `class A { };
class B : public A { public: B() {} B(A a) { /*...*/ } };
A a; B b;
a = b;          // corect: derivată -> bază
b = a;          // corect DOAR datorită constructorului B(A)
void f(A x);
f(b);           // corect` }
  ]
},
{
  id: "c9", nr: 9, icon: "💎",
  title: "Moștenire multiplă, virtual, clase abstracte",
  subtitle: "Problema diamantului, moștenire virtuală, legare statică/dinamică, funcții virtuale pure",
  sections: [
    { t: "Moștenirea multiplă",
      p: "O clasă derivată moștenește din <b>mai multe clase de bază</b>. Problema: atributele comune se moștenesc <b>de mai multe ori</b>. Accesul la ele se face prin calificare: <code>Baza1::atribut</code>, <code>Baza2::atribut</code>.",
      code: `class persoana { protected: char *nume; };
class student  : public persoana { protected: int nrmatr; };
class profesor : public persoana { protected: int cod; };
class doctorand : public student, public profesor {
    void Tipareste() {
        printf("%s", profesor::nume);  // copia 1
        printf("%s", student::nume);   // copia 2
        // printf("%s", nume);         // EROARE: ambiguu
    }
};` },
    { t: "Moștenirea virtuală (problema diamantului)",
      p: "Pentru ca derivata finală să conțină <b>o singură copie</b> a atributelor bazei comune, clasele intermediare derivă <code>virtual public</code>. Constructorul bazei virtuale este apelat <b>direct de clasa cea mai derivată</b>.",
      code: `class student  : virtual public persoana { ... };
class profesor : virtual public persoana { ... };
class doctorand : public student, public profesor {
public:
    doctorand(char *n, int nm, int c, int a)
        : persoana(n), student(n, nm), profesor(n, c) { an = a; }
    void Tipareste() { printf("%s", nume); }   // acum NU mai e ambiguu
};` },
    { t: "Legarea metodelor: statică vs. dinamică",
      p: "<ul><li><b>Legare statică (early binding)</b> – metodele clasice: adresa de apel e fixată la <b>compilare–linkeditare</b> și nu se mai poate modifica.</li><li><b>Legare dinamică (late binding)</b> – metodele <b>virtuale</b>: la compilare se construiește o <b>tabelă de adrese</b> (vtable); decizia se ia la <b>execuție</b>, în funcție de obiectul spre care indică pointerul.</li></ul>Un <b>pointer la clasa de bază</b> poate conține adresa unui obiect al clasei derivate." },
    { t: "Funcții membre virtuale",
      p: "Sintaxă: <code>virtual TipReturnat Nume(params)</code>.<ul><li>Se declară <code>virtual</code> în <b>clasa de bază</b>.</li><li>În derivate pot fi <b>moștenite</b> sau <b>redefinite</b>.</li><li><b>Constructorii și metodele statice nu pot fi virtuale.</b></li><li>Efectul se vede la apelul prin <b>pointeri</b> (sau referințe).</li></ul>",
      code: `class punct {
protected: int x, y;
public:
    punct(int a, int b) { x = a; y = b; }
    virtual void tiparire() { printf("din baza (%d,%d)", x, y); }
};
class pixel : public punct {
    long color;
public:
    pixel(int a, int b, long c) : punct(a, b), color(c) {}
    void tiparire() { printf("din deriv (%d,%d,%ld)", x, y, color); }
};
punct p(1, 2); pixel pi(5, 6, 7);
punct *pp = &p;  pp->tiparire();   // din baza
pp = &pi;        pp->tiparire();   // FĂRĂ virtual: din baza
                                   // CU virtual:   din deriv` },
    { t: "Metode virtuale nule și pure",
      p: "<ul><li><b>Virtuală nulă</b>: <code>virtual tip f(params) {}</code> – corp vid.</li><li><b>Virtuală pură</b>: <code>virtual tip f(params) = 0;</code> – doar prototip, <b>nu poate fi apelată</b>; urmează să fie detaliată în derivate.</li></ul>Imprimă bazei un <b>comportament generic</b>, specializat apoi în derivate." },
    { t: "Clase abstracte",
      p: "O clasă este <b>abstractă</b> dacă are <b>cel puțin o metodă virtuală pură</b>. <b>Nu se pot crea obiecte</b> ale unei clase abstracte, dar se pot declara <b>pointeri</b> spre ea. Ex.: aria unei <i>Figuri</i> nu poate fi calculată generic, dar pentru Cerc și Pătrat da.",
      code: `class figura {
public:
    virtual double arie() = 0;        // virtuală pură => clasă abstractă
};
class patrat : public figura {
    double l;
public:
    patrat(double lat) { l = lat; }
    double arie() { return l * l; }
};
class cerc : public figura {
    double r;
public:
    cerc(double raza) { r = raza; }
    double arie() { return 3.14 * r * r; }
};
patrat p(2);
figura *f = &p;
f->arie();        // 4 – legare dinamică
// figura A;      // EROARE: clasă abstractă` }
  ]
},
{
  id: "c10", nr: 10, icon: "🎭",
  title: "Polimorfism și fluxuri I/O",
  subtitle: "Suprascriere vs. funcții virtuale, apel metodă din bază, supraîncărcarea << și >>",
  sections: [
    { t: "Definiția polimorfismului",
      p: "Polimorfismul = mecanismul prin care <b>aceeași formă sintactică poate avea înțelesuri diferite</b> în funcție de context.<br>În C++ se realizează prin:<ol type='a'><li><b>suprascriere</b> (redefinirea metodelor în clasele derivate);</li><li><b>funcții virtuale</b>;</li><li><b>supraîncărcare</b> (operatori, funcții cu același nume și parametri diferiți) – polimorfism <b>parametric</b>.</li></ol>" },
    { t: "Tip a (suprascriere) vs. tip b (virtual)",
      p: "<table class='tbl'><tr><th>Tip a – suprascriere</th><th>Tip b – funcții virtuale</th></tr><tr><td>metodele moștenite sunt redefinite cu <b>același nume și aceiași parametri</b></td><td>metodele au același nume (polimorfism de moștenire)</td></tr><tr><td>alegerea metodei la <b>compilare–linkeditare</b></td><td>alegerea metodei la <b>execuție</b></td></tr><tr><td>legare statică</td><td>legare dinamică (late binding)</td></tr></table>" },
    { t: "Polimorfism tip a – suprascriere",
      p: "Metodele bazei (public/protected) se moștenesc și pot fi apelate pe obiecte derivate. Dacă nu corespund, se <b>redefinesc cu aceeași semnătură</b>; se alege după tipul obiectului. Pentru a apela versiunea din bază: <code>B::f()</code>.",
      code: `class B { public: void f() { printf("din B"); } };
class A : public B {
public:
    void f() {
        B::f();     // apelul versiunii din bază
        printf("din A");
    }
};
A a; B b;
a.f();   // din B din A
b.f();   // din B`,
      warn: "Dacă în <code>A::f()</code> scrii <code>f()</code> fără <code>B::</code>, obții un <b>apel recursiv infinit</b> al lui A::f." },
    { t: "Polimorfism tip b – funcții virtuale",
      p: "Fără <code>virtual</code>, apelul prin <code>B *p</code> alege mereu B::f (după tipul pointerului). Cu <code>virtual</code> în bază, se alege după <b>tipul real al obiectului</b>.",
      code: `class B { public: virtual void f() { printf("Apel din B"); } };
class A : public B { public: void f() { printf("Apel din A"); } };
A a; B b;
B *p = &b;  p->f();   // Apel din B
p = &a;     p->f();   // Apel din A (fără virtual: tot "din B")` },
    { t: "Fluxuri (stream-uri)",
      p: "La nivel jos, un fișier e un <b>flux de octeți</b>; la nivel utilizator, o secvență de date de tipuri diferite. <b>Stream</b> = flux de date de la o sursă la o destinație (intrare, ieșire sau mixt). Inserare pe fluxul de ieșire, extragere pe cel de intrare.<br><code>iostream</code> conține clasele <b>istream</b>, <b>ostream</b> și obiectele <b>cin</b>, <b>cout</b>. Prin convenție, inserarea se face cu <code>&lt;&lt;</code>, extragerea cu <code>&gt;&gt;</code>." },
    { t: "Supraîncărcarea << și >>",
      p: "Pentru tipuri proprii, ca <b>funcții globale friend</b> (primul operand e stream-ul, nu obiectul nostru). Returnează referință la stream → permite înlănțuirea <code>cout &lt;&lt; a &lt;&lt; b</code>.",
      code: `class NrComplex {
    float re, im;
public:
    NrComplex(float r = 0, float i = 0) { re = r; im = i; }
    friend istream& operator>>(istream&, NrComplex&);
    friend ostream& operator<<(ostream&, const NrComplex&);
};
istream& operator>>(istream &in, NrComplex &c) {
    in >> c.re >> c.im;
    return in;
}
ostream& operator<<(ostream &out, const NrComplex &c) {
    out << c.re << "+" << c.im << "i";
    return out;
}
NrComplex z;
cin >> z;
cout << z;`,
      tip: "La <code>&gt;&gt;</code> obiectul se transmite prin <b>referință ne-const</b> (îl modificăm)." }
  ]
},
{
  id: "c11", nr: 11, icon: "🏭",
  title: "Template-uri și Design Patterns",
  subtitle: "Clase generice, șabloane de proiectare, Abstract Factory",
  sections: [
    { t: "Template-uri (programare generică)",
      p: "Caracteristică C++ ce permite scrierea de cod <b>fără a cunoaște tipul concret</b> folosit ulterior. <b>Clasele template sunt clase generice</b> (a nu se confunda cu clasele abstracte!) – tipul atributelor se cunoaște abia la instanțiere.",
      code: `template <class TipElem>
class Triplet {
    TipElem a1, a2, a3;
public:
    int NumaraElemente();
};
// definirea unei metode în afara clasei:
template <class TipElem>
int Triplet<TipElem>::NumaraElemente() { return 3; }

Triplet<int> t1;          // triplet de întregi
Triplet<Persoana> t2;     // triplet de persoane` },
    { t: "Parametri non-tip în template",
      p: "Antetul poate conține și parametri obișnuiți: <code>template &lt;class T, int dim&gt;</code>.",
      code: `template <class T, int lg>
class vector {
    T v[lg];
public:
    void cit() { for (int i = 0; i < lg; i++) cin >> v[i]; }
    void tip();
};
template <class T, int lg>
void vector<T, lg>::tip() {
    for (int i = 0; i < lg; i++) cout << "\\t" << v[i];
}
vector<int, 4> vi;     // 4 întregi
vector<char, 4> vc;    // 4 caractere`,
      tip: "Pentru <code>vector&lt;Complex&gt;</code>, clasa Complex trebuie să aibă supraîncărcați <code>&gt;&gt;</code> și <code>&lt;&lt;</code>, folosiți în cit()/tip()." },
    { t: "Șabloane de proiectare (Design Patterns)",
      p: "Altceva decât template-urile; în mare parte <b>independente de limbaj</b>. Un șablon de proiectare = <b>soluție comună a unei probleme recurente</b>, compus din: <b>nume, problemă, soluție, costuri–beneficii</b>. Conduc la o bună practică de proiectare OO.<br><br><b>După scop:</b><ul><li><b>Creaționale</b> – modul de creare a obiectelor;</li><li><b>Structurale</b> – structura claselor și obiectelor;</li><li><b>Comportamentale</b> – modul de interacțiune.</li></ul><b>După domeniu:</b> aplicate <b>claselor</b> (relații de moștenire – statice) sau <b>obiectelor</b> (relații între obiecte – dinamice)." },
    { t: "Șabloane creaționale",
      p: "Exemple: <b>Abstract Factory</b> (obiecte), <b>Builder</b> (obiecte), <b>Singleton</b> (obiecte), <b>Factory Method</b> (clase).<br><b>Rol</b>: abstractizează procesul de instanțiere. La nivel de clasă – folosesc moștenirea pentru a schimba clasa instanțiată (Factory Method); la nivel de obiect – <b>deleagă</b> instanțierea altui obiect (Builder, Abstract Factory).<br><b>Specific</b>: încapsulează informația despre clasele concrete și ascund modul de creare a instanțelor.<br><b>Avantaje</b>: flexibilitate (ce, cine, cum, când creează), reutilizare, extensibilitate. Pot fi <b>concurente</b> sau <b>complementare</b>. Tendință: compunerea obiectelor în detrimentul moștenirii ⇒ mai puține clase, mai multe obiecte." },
    { t: "Abstract Factory (Kit)",
      p: "<b>Scop</b>: oferă o interfață pentru crearea <b>familiilor de obiecte</b> înrudite, <b>fără a specifica clasele concrete</b>.<br><b>Când</b>: clientul trebuie să fie independent de modul de creare; aplicația se configurează cu una sau mai multe familii de produse; obiectele create trebuie să fie compatibile.<br><b>Participanți</b>:<ul><li><b>FabricaAbstractă</b> – interfață (clasă abstractă) cu operațiile de creare;</li><li><b>FabricaConcretă</b> – derivată, implementează crearea produselor concrete;</li><li><b>ProdusAbstract</b> – interfața produselor;</li><li><b>ProdusConcret</b> – implementarea, derivată din ProdusAbstract;</li><li><b>Client</b> – folosește <b>doar</b> interfețele abstracte.</li></ul>" },
    { t: "Abstract Factory – avantaje / dezavantaje",
      p: "✅ <b>Izolarea claselor concrete</b> (numele lor nu apar în codul clientului)<br>✅ <b>Schimbarea ușoară a familiei</b> de produse<br>✅ <b>Consistență</b> – la un moment dat se folosesc produse dintr-o singură familie<br>❌ <b>Greu de extins cu noi tipuri de produse</b> – interfața fabricii abstracte fixează produsele; extinderea cere modificarea clasei abstracte și a tuturor subclaselor." },
    { t: "Abstract Factory – cod",
      code: `class FormaGeometrica {               // ProdusAbstract
public:
    virtual void deseneaza() = 0;
};
class Cerc : public FormaGeometrica { public: void deseneaza() { cout << "Cerc\\n"; } };
class Patrat : public FormaGeometrica { public: void deseneaza() { cout << "Patrat\\n"; } };
class Elipsa : public FormaGeometrica { public: void deseneaza() { cout << "Elipsa\\n"; } };
class Dreptunghi : public FormaGeometrica { public: void deseneaza() { cout << "Dreptunghi\\n"; } };

class FabricaForme {                  // FabricaAbstractă
public:
    virtual FormaGeometrica* CreareFormaCurba() = 0;
    virtual FormaGeometrica* CreareFormaDreapta() = 0;
};
class FabricaFormeSimple : public FabricaForme {    // FabricaConcretă 1
public:
    FormaGeometrica* CreareFormaCurba()   { return new Cerc; }
    FormaGeometrica* CreareFormaDreapta() { return new Patrat; }
};
class FabricaFormeGenerale : public FabricaForme {  // FabricaConcretă 2
public:
    FormaGeometrica* CreareFormaCurba()   { return new Elipsa; }
    FormaGeometrica* CreareFormaDreapta() { return new Dreptunghi; }
};

int main() {                          // Client
    FabricaForme *ff = new FabricaFormeGenerale;  // doar aici schimbi familia
    FormaGeometrica *f = ff->CreareFormaCurba();  // Elipsa
    f->deseneaza();
}` }
  ]
}
];
