// Întrebări grilă POO în Python (Cursurile 2–11)
window.QUIZ_PY = [
// ---------- Curs 2 ----------
{c:"c2", q:"Ce afișează codul?", code:`a = [1, 2]
ref = a
ref.append(3)
print(len(a), a is ref)`, o:["2 False","3 True","3 False","2 True"], a:1, e:"ref și a sunt referințe către aceeași listă mutabilă; modificarea prin ref se vede și prin a."},
{c:"c2", q:"Ce face instrucțiunea del x în Python?", o:["Eliberează forțat memoria imediat, ca delete din C++","Șterge referința (numele) x; memoria e eliberată de GC când nu mai există referințe","Setează x pe 0","Apelează întotdeauna __init__"], a:1, e:"del elimină numele din domeniul curent. Memoria este gestionată automat prin reference counting + Garbage Collector."},
{c:"c2", q:"Cum se modifică o variabilă globală x din interiorul unei funcții Python?", o:["::x = 2","global x, urmat de x = 2","extern x = 2","self.x = 2"], a:1, e:"Fără declarația global x, atribuirea x = 2 ar crea o variabilă locală nouă."},
{c:"c2", q:"Ce se întâmplă dacă definești două funcții cu același nume în același modul Python?", o:["Supraîncărcare automată după numărul de parametri","A doua definiție o suprascrie pe prima","Eroare de sintaxă","Compilatorul alege aleator"], a:1, e:"Python nu are supraîncărcare pe semnătură ca C++; se folosesc valori implicite, *args sau @singledispatch."},
{c:"c2", q:"Un Tip Abstract de Date (TAD) este format din:", o:["reprezentare + operații","dicționar + listă","modul + pachet","funcție + decorator"], a:0, e:"Definiția generală a TAD rămâne aceeași indiferent de limbaj."},

// ---------- Curs 3 ----------
{c:"c3", q:"Ce convenție declanșează 'name mangling' (_Clasa__atr) în Python?", o:["un singur underscore: _atr","dublu underscore la început: __atr","underscore la final: atr_","MAJUSCULE: ATR"], a:1, e:"__atr este redenumit intern în _NumeClasa__atr pentru a simula atributele private."},
{c:"c3", q:"Ce reprezintă parametrul self dintr-o metodă de instanță?", o:["Clasa însăși","Referința la obiectul curent (echivalentul lui this)","Primul atribut al clasei","O variabilă globală"], a:1, e:"self este referința obiectului curent; se declară explicit, dar Python îl transmite automat la apel."},
{c:"c3", q:"Ce metodă specială inițializează atributele unei instanțe nou create?", o:["__start__","__init__","__create__","__main__"], a:1, e:"__init__ inițializează obiectul după ce __new__ l-a alocat."},
{c:"c3", q:"De ce este periculos def __init__(self, elem=[]): ?", o:["Este eroare de sintaxă","Lista [] este creată o singură dată și partajată între toate instanțele","Nu poate primi liste la apel","Încetinește Garbage Collector-ul"], a:1, e:"Valorile implicite sunt evaluate o singură dată la definirea funcției; corect se scrie elem=None."},
{c:"c3", q:"Cum definești în Python un getter care se accesează ca un atribut (z.re)?", o:["@staticmethod","@property","@classmethod","@getter"], a:1, e:"@property transformă metoda într-un atribut calculat (selector); cu @re.setter adaugi și modificator."},

// ---------- Curs 4 ----------
{c:"c4", q:"Ce face instrucțiunea p2 = p1 pentru un obiect al unei clase Python?", o:["Copiază adânc obiectul","Copiază superficial obiectul","Creează doar o nouă referință către ACELAȘI obiect","Apelează __copy__"], a:2, e:"Atribuirea nu copiază obiecte; ambele variabile referă aceeași instanță."},
{c:"c4", q:"Ce afișează codul?", code:`import copy
class P:
    def __init__(self, note): self.note = note
p1 = P([10])
p2 = copy.copy(p1)
p1.note.append(9)
print(p2.note)`, o:["[10]","[10, 9]","[]","Eroare"], a:1, e:"copy.copy face copiere superficială: lista internă note este partajată între p1 și p2."},
{c:"c4", q:"Ce funcție garantează o copie complet independentă a unui obiect cu liste imbricate?", o:["copy.copy(obj)","copy.deepcopy(obj)","obj.clone()","dict(obj)"], a:1, e:"copy.deepcopy copiază recursiv toate obiectele conținute."},
{c:"c4", q:"Cum creezi un obiect complet imutabil (echivalentul const) folosind dataclasses?", o:["@dataclass(const=True)","@dataclass(frozen=True)","@dataclass(readonly=True)","@dataclass(static=True)"], a:1, e:"frozen=True interzice modificarea atributelor după creare (ridică FrozenInstanceError)."},
{c:"c4", q:"Cum se realizează un atribut read-only (ex. CNP) într-o clasă obișnuită Python?", o:["const self.cnp","@property fără setter","__del__","@staticmethod"], a:1, e:"O proprietate fără @cnp.setter poate fi citită, dar atribuirea ridică AttributeError."},

// ---------- Curs 5 ----------
{c:"c5", q:"Unde se declară un atribut partajat de toate instanțele (echivalentul static)?", o:["În __init__, pe self","Direct în corpul clasei, în afara metodelor","Într-un modul separat","În __del__"], a:1, e:"Atributele definite direct în corpul clasei aparțin clasei (un singur exemplar comun)."},
{c:"c5", q:"Ce se întâmplă dacă în __init__ scrii self.nr += 1 când nr este atribut de clasă?", o:["Crește atributul de clasă","Creează un atribut de instanță self.nr care îl umbrește pe cel de clasă","Eroare de sintaxă","Șterge atributul de clasă"], a:1, e:"Pentru a modifica atributul de clasă trebuie scris Clasa.nr += 1 sau cls.nr += 1."},
{c:"c5", q:"Care este diferența dintre @classmethod și @staticmethod?", o:["@classmethod primește cls ca prim parametru; @staticmethod nu primește nici self, nici cls","@staticmethod primește self","Nu există nicio diferență","@classmethod nu poate fi apelat pe clasă"], a:0, e:"@classmethod primește clasa (cls) și poate accesa atributele clasei sau construi instanțe ale subclaselor."},
{c:"c5", q:"Ce metodă dunder se definește pentru a permite expresia 2.5 + z (float + Complex)?", o:["__add__","__radd__","__iadd__","__friend_add__"], a:1, e:"__radd__ (reflected add) este apelată când operandul stâng nu știe să adune tipul din dreapta."},
{c:"c5", q:"Poate fi supraîncărcat operatorul de atribuire = în Python?", o:["Da, prin __assign__","Da, prin __eq__","Nu — în Python = leagă mereu un nume de un obiect","Doar în subclasele lui object"], a:2, e:"= nu poate fi supraîncărcat (__eq__ este pentru ==, nu =)."},
{c:"c5", q:"Ce metode speciale implementează v[i] și v[i] = val?", o:["__index__ și __assign__","__getitem__ și __setitem__","__get__ și __set__","__call__ și __init__"], a:1, e:"__getitem__ pentru citire prin [], __setitem__ pentru scriere prin []."},

// ---------- Curs 6 ----------
{c:"c6", q:"Ce metodă face un obiect apelabil ca o funcție, de ex. A(2, 3)?", o:["__apply__","__call__","__exec__","__run__"], a:1, e:"__call__ este echivalentul supraîncărcării operatorului () din C++."},
{c:"c6", q:"Are Python operatorii ++ și --?", o:["Da, exact ca C++","Doar ++, nu și --","Nu — se folosesc += (__iadd__) și -= (__isub__)","Doar pentru clase proprii"], a:2, e:"Python nu are ++ și --; incrementarea se scrie x += 1."},
{c:"c6", q:"Ce metodă alocă efectiv instanța înaintea lui __init__?", o:["__alloc__","__new__","__malloc__","__create__"], a:1, e:"__new__(cls, ...) creează și returnează obiectul; apoi Python apelează __init__(self, ...)."},
{c:"c6", q:"Ce metode trebuie să implementeze un iterator nativ în Python?", o:["__start__ și __stop__","__iter__ și __next__","__begin__ și __end__","__arrow__"], a:1, e:"Protocolul de iterare în Python folosește __iter__ și __next__."},
{c:"c6", q:"Ce metodă este apelată când accesezi un atribut inexistent pe un obiect (utilă pentru proxy/delegare)?", o:["__getattr__","__missing__","__notfound__","__proxy__"], a:0, e:"__getattr__(self, nume) este apelată doar când atributul nu se găsește pe obiect."},

// ---------- Curs 7 ----------
{c:"c7", q:"Ce rezultat are 1 / 2 în Python 3?", o:["0","0.5","1","TypeError"], a:1, e:"În Python 3, / face întotdeauna împărțire reală; împărțirea întreagă este //."},
{c:"c7", q:"Ce rezultat are \"5\" + 2 în Python?", o:["7","\"52\"","TypeError (Python nu convertește implicit str în int)","\"7\""], a:2, e:"Python este strongly typed: trebuie conversie explicită int(\"5\") + 2 sau \"5\" + str(2)."},
{c:"c7", q:"Ce metodă specială permite conversia float(q) pentru clasa Rational?", o:["__double__","__float__","operator_float","__to_float__"], a:1, e:"float(q) apelează q.__float__()."},
{c:"c7", q:"Cum se implementează curat o asociere multiplă ordonată în Python?", o:["Cu un atribut de tip list","Cu un atribut de tip set","Prin moștenire multiplă","Cu @staticmethod"], a:0, e:"list păstrează ordinea elementelor; set este neordonat."},
{c:"c7", q:"Când implementăm o asociere printr-o clasă nouă (ex. CarteImprumutata)?", o:["La asocieri m:n bidirecționale sau când legătura are atribute proprii","La orice agregare","Doar la moștenire","Niciodată în Python"], a:0, e:"Exact aceeași regulă de proiectare UML ca în curs."},

// ---------- Curs 8 ----------
{c:"c8", q:"Cum se implementează agregarea recursivă (Salariat are un șef Salariat) în Python?", o:["Cu un pointer explicit Salariat*","Cu un atribut referință sef=None (toate variabilele sunt deja referințe)","Nu este posibilă în Python","Prin moștenire din Salariat"], a:1, e:"În Python nu există problema tipului incomplet din C++; self.sef = sef (implicit None) merge direct."},
{c:"c8", q:"Dacă clasa derivată Student definește propriul __init__, constructorul bazei Persoana:", o:["se apelează automat înainte","NU se apelează automat — trebuie apelat cu super().__init__(...)","se apelează automat după","nu poate fi apelat"], a:1, e:"Diferență majoră față de C++: în Python trebuie să chemi explicit super().__init__(...)."},
{c:"c8", q:"Ce returnează isinstance(Student('Ana', 20, 1), Persoana)?", o:["False","True","None","TypeError"], a:1, e:"isinstance ține cont de ierarhia de moștenire: un Student este și o Persoana."},
{c:"c8", q:"Cum se scrie derivarea clasei Student din Persoana în Python?", o:["class Student : public Persoana:","class Student(Persoana):","class Student extends Persoana:","class Student -> Persoana:"], a:1, e:"Clasele de bază se pun între paranteze după numele clasei derivate."},

// ---------- Curs 9 ----------
{c:"c9", q:"Cum rezolvă Python problema diamantului la moștenirea multiplă?", o:["Prin cuvântul cheie virtual public","Prin algoritmul MRO (C3 Linearization) + super() cooperativ","Interzice moștenirea multiplă","Copiază atributele de două ori"], a:1, e:"MRO stabilește o ordine unică în care fiecare clasă din diamant apare o singură dată."},
{c:"c9", q:"Ce metodă afișează ordinea de rezolvare a metodelor pentru clasa Doctorand?", o:["Doctorand.order()","Doctorand.mro()","Doctorand.bases()","mro(Doctorand)"], a:1, e:"Clasa.mro() sau Clasa.__mro__."},
{c:"c9", q:"Cum se declară o metodă cu legare dinamică (virtuală) în Python?", o:["Cu cuvântul virtual","Nu trebuie nimic special — TOATE metodele au legare dinamică implicit","Cu @virtual","Cu @dynamic"], a:1, e:"În Python rezolvarea metodelor are loc întotdeauna la execuție."},
{c:"c9", q:"Cum declari o clasă abstractă cu o metodă abstractă în Python?", o:["Moștenești din ABC și pui @abstractmethod pe metodă","Scrii = 0 la finalul metodei","Scrii abstract class Figura:","Pui pass în orice clasă"], a:0, e:"from abc import ABC, abstractmethod."},
{c:"c9", q:"Ce se întâmplă dacă încerci să instanțiezi o clasă abstractă Figura(ABC) cu metoda @abstractmethod arie?", o:["Se creează obiectul cu arie = None","Ridică TypeError","Ridică ValueError","Returnează 0"], a:1, e:"Python interzice instanțierea claselor care au metode abstracte neimplementate (TypeError)."},

// ---------- Curs 10 ----------
{c:"c10", q:"Ce afișează codul?", code:`class B:
    def f(self): print("B", end="")
class A(B):
    def f(self):
        super().f()
        print("A", end="")
A().f()`, o:["A","B","BA","AB"], a:2, e:"super().f() apelează întâi B.f() ('B'), apoi se execută print('A') → BA."},
{c:"c10", q:"Ce înseamnă Duck Typing în Python?", o:["Clasele trebuie să moștenească obligatoriu din aceeași bază","Două obiecte pot fi folosite polimorfic dacă au metoda necesară, fără o bază comună","Verificarea strictă a tipurilor la compilare","Supraîncărcarea operatorului <<"], a:1, e:"Contează comportamentul (metodele disponibile), nu neapărat ierarhia de moștenire."},
{c:"c10", q:"Care metodă este apelată de print(obj) în Python (echivalentul operatorului <<)?", o:["__print__","__str__","__out__","__show__"], a:1, e:"print(obj) apelează str(obj) → __str__ (sau cade pe __repr__ dacă __str__ lipsește)."},
{c:"c10", q:"Care este avantajul blocului with open('date.txt') as f: ?", o:["Citește mai rapid","Închide automat fișierul la ieșirea din bloc, chiar și în caz de excepție","Creează automat o clasă","Convertește fișierul în JSON"], a:1, e:"Context manager-ul garantează apelul __exit__ (închiderea resursei)."},

// ---------- Curs 11 ----------
{c:"c11", q:"Cum se declară o clasă generică Triplet[T] cu typing în Python?", o:["template <class T> class Triplet:","class Triplet(Generic[T]): cu T = TypeVar('T')","generic class Triplet<T>:","class Triplet(ABC[T]):"], a:1, e:"Din modulul typing: TypeVar și Generic[T] (sau class Triplet[T]: în Python 3.12+)."},
{c:"c11", q:"În Python, o clasă generică Generic[T] verifică tipul T la rulare (runtime)?", o:["Da, aruncă TypeError automat","Nu — adnotările de tip sunt pentru verificatoare statice (mypy, IDE)","Da, doar pentru int și str","Doar dacă folosești @abstractmethod"], a:1, e:"Python ignoră parametrii Generic[T] la runtime; aceștia servesc analizei statice și documentării."},
{c:"c11", q:"Care sunt cei 5 participanți ai șablonului Abstract Factory?", o:["FabricaAbstractă, FabricaConcretă, ProdusAbstract, ProdusConcret, Client","Clasă, Obiect, Metodă, Atribut, Pointer","Template, Generic, TypeVar, ABC, Object","Builder, Director, Produs, Client, Singleton"], a:0, e:"Participanții unui Design Pattern sunt identici în C++ și Python."},
{c:"c11", q:"În exemplul Abstract Factory, dacă clientul primește FabricaFormeSimple(), ce returnează creare_forma_dreapta()?", o:["Dreptunghi","Patrat","Cerc","Elipsa"], a:1, e:"FabricaFormeSimple produce Cerc (curbă) și Patrat (dreaptă)."}
];
