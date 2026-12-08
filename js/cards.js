// Flashcard-uri: c = curs, q = față, a = verso (HTML permis)
window.CARDS = [
{c:"c2", q:"Ce este o referință în C++?", a:"Un <b>sinonim</b> (alt nume) pentru o variabilă existentă: <code>int &ref = var;</code>. Modificările prin ref afectează var și invers."},
{c:"c2", q:"Cele 5 variante de folosire a lui <code>new</code>", a:"<code>new int</code> · <code>int &r = *new int</code> · <code>new int(100)</code> · <code>int &r = *new int(100)</code> · <code>new int[100]</code>"},
{c:"c2", q:"<code>delete p</code> vs <code>delete[] p</code>", a:"<code>delete p</code> pentru <code>new T</code>; <code>delete[] p</code> pentru <code>new T[n]</code>."},
{c:"c2", q:"Ce este o funcție inline?", a:"Funcție al cărei apel este <b>înlocuit cu corpul ei</b> de compilator. Pentru funcții scurte. Metodele definite în corpul clasei sunt implicit inline."},
{c:"c2", q:"Când pot coexista două funcții cu același nume?", a:"Când diferă <b>numărul și/sau tipul parametrilor</b> (supraîncărcare)."},
{c:"c2", q:"La ce folosește <code>::x</code>?", a:"Accesează variabila <b>globală</b> x ascunsă de o variabilă locală cu același nume."},
{c:"c2", q:"TAD = ?", a:"<b>Reprezentare + operații</b>."},
{c:"c2", q:"Diferența struct / class", a:"În <b>struct</b> membrii sunt implicit <b>public</b>; în <b>class</b> sunt implicit <b>private</b> ⇒ class asigură protecția datelor."},
{c:"c2", q:"Definiția POO", a:"Programele = <b>mulțimi de obiecte care cooperează</b>; obiectele = <b>instanțe ale claselor</b>; clasele fac parte dintr-o <b>ierarhie</b>, corelate prin <b>moștenire</b>."},

{c:"c3", q:"Cele 3 moduri de protecție", a:"<b>private</b> (doar clasa; implicit) · <b>protected</b> (clasa + derivatele) · <b>public</b> (oricine)."},
{c:"c3", q:"Ce tip NU poate avea o dată membră a clasei X?", a:"Tipul <b>X</b> însuși. Poate fi însă <code>X*</code> sau <code>X&</code>."},
{c:"c3", q:"Cele 4 categorii de metode", a:"<b>Constructori</b>, <b>destructori</b>, <b>selectori</b> (nu modifică starea), <b>modificatori</b> (modifică starea)."},
{c:"c3", q:"Ce este pointerul <code>this</code>?", a:"Parametru implicit = <b>adresa obiectului curent</b>. Declarat <code>Clasa *const this</code>. Nu există în funcții statice și nu poate fi modificat."},
{c:"c3", q:"Cele 3 durate de viață ale datelor", a:"<b>Statică</b> (tot programul, init. 0) · <b>locală</b> (stivă, bloc, nedefinită) · <b>dinamică</b> (heap, new/delete, nedefinită)."},
{c:"c3", q:"Creare obiect = ?", a:"<b>Alocare + (inițializare)</b> – realizată de constructor."},
{c:"c3", q:"Regulile constructorilor (6)", a:"1. nume = numele clasei · 2. fără tip returnat · 3. fără pointeri la constructori · 4. nu se moștenesc · 5. parametri: nu obiecte X prin valoare, doar X* / X& · 6. nu se apelează explicit (în general)."},
{c:"c3", q:"Când NU mai generează compilatorul constructorul implicit?", a:"Când programatorul a definit <b>cel puțin un constructor</b> (de ex. cu parametri)."},
{c:"c3", q:"Ce ambiguitate pot crea parametrii impliciți?", a:"<code>Complex()</code> + <code>Complex(float a=0, float b=0)</code> ⇒ la <code>Complex z;</code> nu se știe care se apelează."},
{c:"c3", q:"Constructorul vid", a:"<code>Complex(){}</code> – simulează constructorul implicit când există deja constructori cu parametri; obiectul rămâne neinițializat."},

{c:"c4", q:"Antetul constructorului de copiere", a:"<code>NumeClasa(const NumeClasa &ref)</code>"},
{c:"c4", q:"Când se apelează constructorul de copiere?", a:"<code>X b(a);</code> · <code>X b = a;</code> · transmiterea obiectelor <b>prin valoare</b> ca parametri. NU la <code>b = a;</code> (acolo e operator=)."},
{c:"c4", q:"Copiere superficială vs. adâncă", a:"<b>Superficială</b> (implicită): copiază adresele pointerilor ⇒ zonă comună, dublă eliberare. <b>Adâncă</b>: alocă memorie nouă și copiază datele."},
{c:"c4", q:"Destructorul – caracteristici", a:"<code>~NumeClasa()</code>, unul singur pe clasă, fără parametri; acțiune inversă constructorului. Pentru obiecte dinamice se apelează prin <code>delete</code>."},
{c:"c4", q:"<code>const char *p</code> vs <code>char * const p</code>", a:"<code>const char *p</code>: datele sunt constante, p se poate muta. <code>char * const p</code>: p e constant, datele se pot modifica."},
{c:"c4", q:"Cum se inițializează o dată membră const?", a:"Prin <b>lista de inițializare</b>: <code>Cuvant(int d) : dim(d) {}</code>"},
{c:"c4", q:"const membru vs static membru", a:"<b>const</b>: constant pe viața fiecărui obiect, poate diferi între obiecte. <b>static</b>: un singur exemplar comun tuturor."},
{c:"c4", q:"<code>int f() const;</code> vs <code>const int f();</code>", a:"Prima: <b>funcție membră const</b> (nu modifică obiectul, apelabilă pe obiecte const). A doua: returnează o valoare constantă."},

{c:"c5", q:"Dată membră statică – declarare și definire", a:"În clasă: <code>static int x;</code> · În afara clasei: <code>int Clasa::x = 0;</code>"},
{c:"c5", q:"Restricțiile funcțiilor statice", a:"Accesează <b>doar date statice</b>, apelează <b>doar funcții statice</b> – nu au <code>this</code>."},
{c:"c5", q:"Cele 3 forme de apel ale unei funcții statice", a:"<code>obiect.f()</code> · <code>ptr->f()</code> · <code>Clasa::f()</code>"},
{c:"c5", q:"Tipuri de elemente friend", a:"1. Funcții friend: globale sau metode ale altor clase · 2. Clase friend."},
{c:"c5", q:"Proprietățile relației de prietenie", a:"<b>Nu</b> e reflexivă/simetrică, <b>nu</b> e tranzitivă, <b>nu</b> se moștenește."},
{c:"c5", q:"Nr. de parametri la supraîncărcarea unui operator", a:"Funcție <b>membră</b>: aritatea − 1. Funcție <b>globală/friend</b>: aritatea."},
{c:"c5", q:"Când folosim friend la supraîncărcare?", a:"Când <b>primul operand</b> poate fi de alt tip decât clasa (ex. <code>x + z</code>, float + Complex)."},
{c:"c5", q:"Operatori care NU pot fi supraîncărcați", a:"<code>.</code> &nbsp; <code>::</code> &nbsp; <code>?:</code>"},
{c:"c5", q:"Pașii lui operator= (clasă cu pointeri)", a:"1. <code>if (this != &src)</code> · 2. eliberează memoria veche · 3. alocă și copiază · 4. <code>return *this;</code>"},
{c:"c5", q:"Antetul operatorului =", a:"<code>NumeClasa& NumeClasa::operator=(const NumeClasa &dr)</code> – doar funcție membră nestatică."},
{c:"c5", q:"Antetul operatorului []", a:"<code>tip& operator[](int i)</code> – returnează referință pentru a putea fi lvalue."},

{c:"c6", q:"Operatorul -> supraîncărcat", a:"Doar funcție membră, returnează <b>pointer la clasă</b> (<code>return this</code> sau pointerul încapsulat). Obiectele ⇒ <b>smart pointers</b>, utile pentru iteratori."},
{c:"c6", q:"Operatorul ()", a:"<code>tip operator()(lista)</code> – oricâți parametri, de orice tip. Folosit pentru matrice: <code>A(2,3) = 4;</code>"},
{c:"c6", q:"Pre- vs. post-incrementare (antete)", a:"<code>X& operator++()</code> – pre · <code>X operator++(int)</code> – post (int = parametru convențional)."},
{c:"c6", q:"Ce returnează postincrementarea?", a:"O <b>copie a obiectului dinainte de incrementare</b> (<code>X temp = *this; ++...; return temp;</code>)."},
{c:"c6", q:"Antetul lui operator new / delete supraîncărcați", a:"<code>void* operator new(size_t lungime)</code> · <code>void operator delete(void *p)</code> – funcții <b>statice</b>."},
{c:"c6", q:"Ce înseamnă <code>::new X</code>?", a:"Apelul operatorului new <b>global, standard</b>, nu al celui supraîncărcat în clasă."},
{c:"c6", q:"Se folosesc new/delete supraîncărcați pentru tablouri?", a:"<b>Nu</b> – pentru tablouri de obiecte se folosesc operatorii standard."},

{c:"c7", q:"Cele 3 situații de conversie implicită", a:"1. operatori binari cu tipuri diferite (inferior→superior; la = dreapta→stânga) · 2. parametru efectiv → tipul formal · 3. valoarea returnată → tipul din antet."},
{c:"c7", q:"Cele 2 forme de cast în C++", a:"<code>(tip) expresie</code> și <code>tip(expresie)</code>"},
{c:"c7", q:"Tabelul conversiilor utilizator", a:"predefinit→TAD: <b>implicită, constructor</b> · TAD→predefinit: <b>explicită, operator</b> · TAD→TAD: <b>ambele</b>."},
{c:"c7", q:"Sintaxa operatorului de conversie", a:"<code>operator double() { return (double)m/n; }</code> – fără tip returnat în antet, fără parametri."},
{c:"c7", q:"Verbele și relațiile între clase", a:"<b>a fi</b> → derivare · <b>a avea</b> → agregare/compoziție · <b>orice alt verb</b> → asociere."},
{c:"c7", q:"Clasificarea asocierilor", a:"După nr. clase: binară/ternară/n-ară · după nr. obiecte: simplă/multiplă · după direcție: uni/bidirecțională. Multiplă: ordonată/neordonată, cu restricții de calificare."},
{c:"c7", q:"Cele 2 moduri de implementare a asocierii", a:"1. <b>Pointeri</b> în clasa asociantă (vector de pointeri pentru n mare) · 2. <b>Clasă nouă</b> (m:n bidirecțional sau legătura are proprietăți proprii)."},
{c:"c7", q:"Simbolul UML de clasă", a:"Dreptunghi cu 3 zone: <b>nume</b> · <b>atribute</b> (<code>Atribut: Tip</code>) · <b>metode</b> (<code>Metoda(params): Tip</code>)."},

{c:"c8", q:"Definiția agregării", a:"Asociere <b>binară, unidirecțională, 1:n</b>, verbul <b>a avea</b> (HasA). Implementare: atribut obiect al clasei agregate."},
{c:"c8", q:"Tipuri de agregare", a:"<b>Fixă</b> (nr. și tip fix) · <b>variabilă</b> (nr. și tip variabil) · <b>recursivă</b> (același tip, prin pointer)."},
{c:"c8", q:"Generalizare vs. specializare", a:"<b>Generalizare</b>: elimini elementele specifice → clasa de bază. <b>Specializare</b>: adaugi elemente noi → clasa derivată."},
{c:"c8", q:"Tabelul de acces la derivare", a:"Derivare <b>public</b>: private→inaccesibil, protected→protected, public→public. Derivare <b>private</b>: private→inaccesibil, protected→private, public→private."},
{c:"c8", q:"Ce NU se moștenește?", a:"<b>Constructorii, destructorii și elementele friend.</b>"},
{c:"c8", q:"Ordinea constructorilor/destructorilor la derivare", a:"Constructori: <b>bazele</b> (ordinea din lista de derivare), apoi <b>derivata</b>. Destructori: <b>invers</b>."},
{c:"c8", q:"Conversii bază ↔ derivată", a:"Derivată → bază: <b>permis</b> (<code>a = b</code>). Bază → derivată: <b>interzis</b>, decât cu constructor <code>B(A a)</code>."},

{c:"c9", q:"Problema moștenirii multiple", a:"Atributele bazei comune se moștenesc <b>de mai multe ori</b> (diamant) ⇒ ambiguitate; acces cu <code>Baza1::atr</code>."},
{c:"c9", q:"Moștenirea virtuală", a:"<code>class B1 : virtual public Baza</code> – o singură copie a bazei comune; constructorul ei e apelat de clasa cea mai derivată."},
{c:"c9", q:"Early binding vs. late binding", a:"<b>Early</b> (statică): adresa fixată la compilare–linkeditare. <b>Late</b> (dinamică): tabelă de adrese, decizie la execuție – metode <b>virtuale</b>."},
{c:"c9", q:"Ce nu poate fi virtual?", a:"<b>Constructorii</b> și <b>metodele statice</b>."},
{c:"c9", q:"Metodă virtuală nulă vs. pură", a:"Nulă: <code>virtual void f() {}</code> · Pură: <code>virtual void f() = 0;</code>"},
{c:"c9", q:"Clasă abstractă", a:"Are <b>cel puțin o metodă virtuală pură</b>; nu se pot crea obiecte, dar se pot folosi pointeri spre ea."},

{c:"c10", q:"Definiția polimorfismului", a:"Aceeași formă sintactică are <b>înțelesuri diferite</b> în funcție de context."},
{c:"c10", q:"Cele 3 moduri de realizare a polimorfismului în C++", a:"a) <b>suprascriere</b> · b) <b>funcții virtuale</b> · c) <b>supraîncărcare</b> (polimorfism parametric)."},
{c:"c10", q:"Tip a vs. tip b", a:"<b>a (suprascriere)</b>: alegere la compilare. <b>b (virtual)</b>: alegere la execuție."},
{c:"c10", q:"Cum apelezi metoda din bază într-o metodă redefinită?", a:"<code>B::f();</code> – fără prefix ⇒ recursie infinită."},
{c:"c10", q:"Antetele operatorilor << și >>", a:"<code>friend ostream& operator<<(ostream&, const X&);</code><br><code>friend istream& operator>>(istream&, X&);</code>"},
{c:"c10", q:"Ce este un stream?", a:"Un <b>flux de date</b> de la o sursă la o destinație (intrare, ieșire sau mixt). Ieșire: inserare (<<); intrare: extragere (>>)."},

{c:"c11", q:"Sintaxa unei clase template", a:"<code>template &lt;class T&gt; class Nume { T atribut; };</code>"},
{c:"c11", q:"Definirea unei metode template în afara clasei", a:"<code>template &lt;class T&gt; Tip Nume&lt;T&gt;::metoda(params) {...}</code>"},
{c:"c11", q:"Clasă generică vs. clasă abstractă", a:"<b>Generică</b> (template): tipul atributelor se fixează la instanțiere. <b>Abstractă</b>: are metode virtuale pure, nu se instanțiază."},
{c:"c11", q:"Componentele unui design pattern", a:"<b>Nume, problemă, soluție, costuri–beneficii.</b>"},
{c:"c11", q:"Clasificarea design patterns", a:"După scop: <b>creaționale, structurale, comportamentale</b>. După domeniu: aplicate <b>claselor</b> sau <b>obiectelor</b>."},
{c:"c11", q:"Șabloane creaționale din curs", a:"Abstract Factory, Builder, Singleton (obiecte) · Factory Method (clase)."},
{c:"c11", q:"Participanții Abstract Factory", a:"FabricaAbstractă, FabricaConcretă, ProdusAbstract, ProdusConcret, Client."},
{c:"c11", q:"Avantaje / dezavantaj Abstract Factory", a:"✅ izolarea claselor concrete, schimbarea familiei, consistență · ❌ greu de adăugat noi tipuri de produse."}
];

// Exerciții practice (temele din curs) cu soluții
window.PRACTICE = [
{c:"c3", title:"Clasa Rational cu constructori", task:"Implementați clasa <b>Rational</b> (numărător, numitor) cu: constructor vid, constructor cu parametri, constructor cu un parametru implicit (numitor = 1), metode de citire și afișare.",
 sol:`#include <iostream>
using namespace std;

class Rational {
    int m, n;                       // numărător, numitor
public:
    Rational() {}                   // constructor vid
    Rational(int a, int b = 1) {    // parametru implicit
        m = a; n = b;
    }
    void citire() { cin >> m >> n; }
    void afisare() const { cout << m << "/" << n << endl; }
};

int main() {
    Rational q1(3, 4), q2(5);       // 3/4 și 5/1
    Rational q3;
    q3.citire();
    q1.afisare(); q2.afisare(); q3.afisare();
    return 0;
}`},
{c:"c4", title:"Clasa Persoana cu copiere adâncă", task:"Clasa <b>Persoana</b> are atributul <code>char *nume</code>. Scrieți constructorul cu parametri, constructorul de copiere (copiere adâncă) și destructorul.",
 sol:`#include <iostream>
#include <cstring>
using namespace std;

class Persoana {
    int cod;
    char *nume;
public:
    Persoana(int c, const char *n) {
        cod = c;
        nume = new char[strlen(n) + 1];
        strcpy(nume, n);
    }
    Persoana(const Persoana &p) {        // copiere ADÂNCĂ
        cod = p.cod;
        nume = new char[strlen(p.nume) + 1];
        strcpy(nume, p.nume);
    }
    ~Persoana() { delete[] nume; }
    void afisare() const { cout << cod << " " << nume << endl; }
};

int main() {
    Persoana p1(1, "Oarecare");
    Persoana p2 = p1;     // zone de memorie diferite
    p1.afisare(); p2.afisare();
    return 0;             // fiecare destructor eliberează propria zonă
}`},
{c:"c5", title:"Clasa Complex cu operatori + - * /", task:"Supraîncărcați pentru clasa <b>Complex</b> operatorii <code>+ - * /</code>, precum și <code>=</code> și <code>+=</code>. Permiteți și expresii de forma <code>x + z</code> (double + Complex).",
 sol:`#include <iostream>
using namespace std;

class Complex {
    double Re, Im;
public:
    Complex(double a = 0, double b = 0) { Re = a; Im = b; }

    friend Complex operator+(const Complex &a, const Complex &b) {
        return Complex(a.Re + b.Re, a.Im + b.Im);
    }
    friend Complex operator-(const Complex &a, const Complex &b) {
        return Complex(a.Re - b.Re, a.Im - b.Im);
    }
    friend Complex operator*(const Complex &a, const Complex &b) {
        return Complex(a.Re * b.Re - a.Im * b.Im, a.Re * b.Im + a.Im * b.Re);
    }
    friend Complex operator/(const Complex &a, const Complex &b) {
        double d = b.Re * b.Re + b.Im * b.Im;
        return Complex((a.Re * b.Re + a.Im * b.Im) / d,
                       (a.Im * b.Re - a.Re * b.Im) / d);
    }
    Complex& operator=(const Complex &z) {
        Re = z.Re; Im = z.Im;
        return *this;
    }
    Complex& operator+=(const Complex &z) {
        Re += z.Re; Im += z.Im;
        return *this;
    }
    void afisare() const { cout << Re << (Im >= 0 ? "+" : "") << Im << "i\\n"; }
};

int main() {
    Complex a(1, 2), b(3, -1), c;
    c = a + b;  c.afisare();
    c = a * b;  c.afisare();
    c = 2.0 + a; c.afisare();  // posibil: friend + constructor de conversie
    c += a;     c.afisare();
    return 0;
}`},
{c:"c5", title:"Clasa Marfa cu membru static", task:"Definiți clasa <b>Marfa</b> cu membrul static <code>CodGestiune</code> și metoda statică <code>SchimbaGestiune</code>.",
 sol:`#include <iostream>
using namespace std;

class Marfa {
    char den[30];
    static int CodGestiune;          // comun tuturor mărfurilor
public:
    static void SchimbaGestiune(int cod) { CodGestiune = cod; }
    static int getGestiune() { return CodGestiune; }
};
int Marfa::CodGestiune = 1;          // definire în afara clasei

int main() {
    cout << Marfa::getGestiune() << endl;  // 1
    Marfa::SchimbaGestiune(7);             // apel fără obiect
    Marfa m;
    cout << m.getGestiune() << endl;       // 7
    return 0;
}`},
{c:"c6", title:"Clasa Ceas cu ++ și -- (pre și post)", task:"Completați clasa <b>Ceas</b> cu pre/post incrementare și pre/post decrementare.",
 sol:`#include <iostream>
using namespace std;

class Ceas {
    int secunde;
public:
    Ceas(int s = 0) { secunde = s; }
    Ceas& operator++()    { ++secunde; return *this; }       // ++c
    Ceas  operator++(int) { Ceas t = *this; ++secunde; return t; } // c++
    Ceas& operator--()    { --secunde; return *this; }       // --c
    Ceas  operator--(int) { Ceas t = *this; --secunde; return t; } // c--
    int get() const { return secunde; }
};

int main() {
    Ceas c(1200), c2;
    c2 = c++;  cout << c2.get() << " " << c.get() << endl;  // 1200 1201
    c2 = --c;  cout << c2.get() << " " << c.get() << endl;  // 1200 1200
    return 0;
}`},
{c:"c7", title:"Conversie Unghi_radian → Unghi_grade", task:"Realizați conversia din TAD <b>UnghiRadian</b> în <b>UnghiGrade</b> (a) prin constructor și (b) prin operator de conversie.",
 sol:`#include <iostream>
using namespace std;
const double PI = 3.14159265;

class UnghiGrade;      // declarare anticipată

class UnghiRadian {
    double rad;
public:
    UnghiRadian(double r = 0) { rad = r; }
    double getRad() const { return rad; }
    operator UnghiGrade();          // (b) conversie prin operator
};

class UnghiGrade {
    double grade;
public:
    UnghiGrade(double g = 0) { grade = g; }
    // (a) varianta prin constructor ar fi:
    // UnghiGrade(const UnghiRadian &u) { grade = u.getRad() * 180 / PI; }
    void afisare() const { cout << grade << " grade\\n"; }
};

UnghiRadian::operator UnghiGrade() {
    return UnghiGrade(rad * 180 / PI);
}

int main() {
    UnghiRadian r(PI / 2);
    UnghiGrade g;
    g = r;           // conversie automată
    g.afisare();     // 90 grade
    return 0;
}`},
{c:"c8", title:"Persoana și Student (derivare)", task:"Definiți clasa de bază <b>Persoana</b> (nume, vârstă) și clasa derivată <b>Student</b> (număr matricol). Transmiteți parametrii către constructorul bazei.",
 sol:`#include <iostream>
#include <string>
using namespace std;

class Persoana {
protected:                         // accesibile în derivată
    string nume;
    int varsta;
public:
    Persoana(string n, int v) : nume(n), varsta(v) {}
    void AfisarePersoana() const { cout << nume << ", " << varsta << " ani"; }
};

class Student : public Persoana {
    int nrMatricol;
public:
    Student(string n, int v, int nr) : Persoana(n, v) { nrMatricol = nr; }
    void AfisareStudent() const {
        AfisarePersoana();
        cout << ", matricol " << nrMatricol << endl;
    }
};

int main() {
    Student s("Ana", 20, 1234);
    s.AfisareStudent();
    Persoana p = s;   // derivată -> bază: permis
    p.AfisarePersoana();
    return 0;
}`},
{c:"c10", title:"Ierarhia Figura (virtuale pure)", task:"Implementați ierarhia <b>Figura</b> → <b>Cerc</b>, <b>Patrat</b>, <b>Triunghi</b> cu metodele virtuale pure <code>arie()</code> și <code>perimetru()</code>.",
 sol:`#include <iostream>
#include <cmath>
using namespace std;

class Figura {                         // clasă abstractă
public:
    virtual double arie() = 0;
    virtual double perimetru() = 0;
    virtual ~Figura() {}
};
class Cerc : public Figura {
    double r;
public:
    Cerc(double raza) : r(raza) {}
    double arie() { return 3.14 * r * r; }
    double perimetru() { return 2 * 3.14 * r; }
};
class Patrat : public Figura {
    double l;
public:
    Patrat(double lat) : l(lat) {}
    double arie() { return l * l; }
    double perimetru() { return 4 * l; }
};
class Triunghi : public Figura {
    double a, b, c;
public:
    Triunghi(double x, double y, double z) : a(x), b(y), c(z) {}
    double perimetru() { return a + b + c; }
    double arie() {                    // formula lui Heron
        double p = perimetru() / 2;
        return sqrt(p * (p - a) * (p - b) * (p - c));
    }
};

int main() {
    Figura *f[3] = { new Cerc(1), new Patrat(2), new Triunghi(3, 4, 5) };
    for (int i = 0; i < 3; i++) {
        cout << f[i]->arie() << " " << f[i]->perimetru() << endl; // legare dinamică
        delete f[i];
    }
    return 0;
}`},
{c:"c11", title:"Clasa template vector", task:"Construiți clasa șablon <b>vector</b> din care se pot instanția: șir de întregi, de reale sau de caractere.",
 sol:`#include <iostream>
using namespace std;

template <class T, int lg>
class vector {
    T v[lg];
public:
    void cit();
    void tip();
};
template <class T, int lg>
void vector<T, lg>::cit() { for (int i = 0; i < lg; i++) cin >> v[i]; }

template <class T, int lg>
void vector<T, lg>::tip() {
    for (int i = 0; i < lg; i++) cout << "\\t" << v[i];
    cout << endl;
}

int main() {
    vector<int, 4> vi;   vi.cit(); vi.tip();
    vector<float, 4> vf; vf.cit(); vf.tip();
    vector<char, 4> vc;  vc.cit(); vc.tip();
    return 0;
}`},
{c:"c11", title:"Automobil cu Abstract Factory", task:"Creați automobile folosind <b>Abstract Factory</b>: identificați participanții și scrieți cod C++ simplu (ex.: fabrici Dacia și BMW care produc Motor și Caroserie).",
 sol:`#include <iostream>
using namespace std;

// ProduseAbstracte
class Motor      { public: virtual void info() = 0; virtual ~Motor() {} };
class Caroserie  { public: virtual void info() = 0; virtual ~Caroserie() {} };

// ProduseConcrete
class MotorDacia : public Motor { public: void info() { cout << "Motor Dacia\\n"; } };
class MotorBMW   : public Motor { public: void info() { cout << "Motor BMW\\n"; } };
class CaroserieDacia : public Caroserie { public: void info() { cout << "Caroserie Dacia\\n"; } };
class CaroserieBMW   : public Caroserie { public: void info() { cout << "Caroserie BMW\\n"; } };

// FabricaAbstracta
class FabricaAuto {
public:
    virtual Motor* creareMotor() = 0;
    virtual Caroserie* creareCaroserie() = 0;
    virtual ~FabricaAuto() {}
};
// FabriciConcrete
class FabricaDacia : public FabricaAuto {
public:
    Motor* creareMotor() { return new MotorDacia; }
    Caroserie* creareCaroserie() { return new CaroserieDacia; }
};
class FabricaBMW : public FabricaAuto {
public:
    Motor* creareMotor() { return new MotorBMW; }
    Caroserie* creareCaroserie() { return new CaroserieBMW; }
};

// Client – folosește doar interfețele abstracte
void asambleaza(FabricaAuto &f) {
    Motor *m = f.creareMotor();
    Caroserie *c = f.creareCaroserie();
    m->info(); c->info();
    delete m; delete c;
}

int main() {
    FabricaDacia fd;      // doar aici se schimbă familia
    asambleaza(fd);
    FabricaBMW fb;
    asambleaza(fb);
    return 0;
}`}
];
