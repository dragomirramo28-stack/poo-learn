// Flashcard-uri POO în Python (Cursurile 2–11)
window.CARDS_PY = [
{c:"c2", q:"Cum funcționează variabilele în Python?", a:"Toate valorile sunt obiecte; variabilele sunt <b>referințe</b> (etichete). Pentru obiecte mutabile (<code>list</code>, <code>dict</code>), două referințe văd aceleași modificări."},
{c:"c2", q:"Ce face <code>del x</code> în Python?", a:"Șterge <b>referința</b> (numele) x. Memoria se eliberează automat prin <b>reference counting + Garbage Collector</b> când nu mai există referințe."},
{c:"c2", q:"Cum modifici o variabilă globală într-o funcție Python?", a:"Folosind <code>global x</code> înainte de atribuire (altfel se creează o variabilă locală)."},
{c:"c2", q:"Cum înlocuiește Python supraîncărcarea funcțiilor?", a:"Prin <b>parametri impliciți</b>, <code>*args</code> / <code>**kwargs</code> sau <code>@functools.singledispatch</code>."},

{c:"c3", q:"Convențiile de acces în Python", a:"<code>x</code> = public · <code>_x</code> = protected (convenție) · <code>__x</code> = private (<b>name mangling</b>: <code>_Clasa__x</code>)."},
{c:"c3", q:"Ce este <code>self</code>?", a:"Primul parametru explicit al metodelor de instanță = <b>referința la obiectul curent</b> (echivalentul lui <code>this</code>)."},
{c:"c3", q:"La ce folosește <code>@property</code>?", a:"Definește un <b>selector (getter)</b> accesat ca atribut (<code>z.re</code>); cu <code>@re.setter</code> adaugi un modificator cu validare."},
{c:"c3", q:"Capcana valorilor implicite mutabile în <code>__init__</code>", a:"NU scrie <code>def __init__(self, a=[])</code> (lista e partajată între instanțe). Scrie <code>a=None</code> și <code>self.a = [] if a is None else list(a)</code>."},

{c:"c4", q:"<code>p2 = p1</code> vs <code>copy.copy</code> vs <code>copy.deepcopy</code>", a:"<code>p2 = p1</code>: aceeași referință · <code>copy.copy</code>: copiere superficială (obiectele interne sunt partajate) · <code>copy.deepcopy</code>: copiere adâncă complet independentă."},
{c:"c4", q:"Echivalentul constructorului de copiere în Python", a:"Metodele speciale <code>__copy__(self)</code> și <code>__deepcopy__(self, memo)</code>."},
{c:"c4", q:"Destructorul în Python și alternativa recomandată", a:"<code>__del__(self)</code> (moment ne-garantat). Pentru resurse se preferă <b>context managers</b> (<code>with</code>, <code>__enter__</code> / <code>__exit__</code>)."},
{c:"c4", q:"Echivalentul lui <code>const</code> în Python", a:"Constante cu <code>MAJUSCULE</code> / <code>Final</code>, atribute read-only cu <code>@property</code> fără setter, obiecte imutabile cu <code>@dataclass(frozen=True)</code>."},

{c:"c5", q:"Unde se definește un atribut static (de clasă) în Python?", a:"Direct în corpul clasei, în afara metodelor. Se modifică prin <code>Clasa.atr</code> sau <code>cls.atr</code> (nu <code>self.atr</code>!)."},
{c:"c5", q:"<code>@staticmethod</code> vs <code>@classmethod</code>", a:"<code>@staticmethod</code>: fără <code>self</code>/<code>cls</code>. <code>@classmethod</code>: primește clasa (<code>cls</code>) și funcționează polimorfic la moștenire."},
{c:"c5", q:"Cum rezolvă Python operanzii inversați (<code>2 + z</code>)?", a:"Prin metodele reflectate: <code>__radd__</code>, <code>__rsub__</code>, <code>__rmul__</code> (echivalentul funcțiilor <code>friend</code> din C++)."},
{c:"c5", q:"Operatorul <code>[]</code> în Python", a:"<code>__getitem__(self, i)</code> pentru citire și <code>__setitem__(self, i, val)</code> pentru scriere."},
{c:"c5", q:"Se poate supraîncărca <code>=</code> în Python?", a:"<b>Nu.</b> Atribuirea leagă întotdeauna un nume de un obiect."},

{c:"c6", q:"Obiect apelabil ca o funcție: <code>A(2, 3)</code>", a:"Se implementează metoda <code>__call__(self, *args)</code>."},
{c:"c6", q:"De ce nu există <code>++</code> / <code>--</code> în Python?", a:"Numerele sunt imutabile; se folosesc <code>+=</code> (<code>__iadd__</code>) și <code>-=</code> (<code>__isub__</code>)."},
{c:"c6", q:"<code>__new__</code> vs <code>__init__</code>", a:"<code>__new__(cls, ...)</code> alocă și returnează obiectul (ca <code>operator new</code>); <code>__init__(self, ...)</code> îl inițializează."},
{c:"c6", q:"Protocolul de iterator în Python", a:"<code>__iter__(self)</code> și <code>__next__(self)</code> (permite <code>for x in obj:</code>)."},

{c:"c7", q:"<code>/</code> vs <code>//</code> în Python 3", a:"<code>1 / 2 == 0.5</code> (împărțire reală); <code>1 // 2 == 0</code> (împărțire întreagă)."},
{c:"c7", q:"Conversia TAD → predefinit în Python", a:"Metodele dunder <code>__float__</code>, <code>__int__</code>, <code>__bool__</code>, <code>__str__</code>."},
{c:"c7", q:"Conversia TAD → TAD în Python", a:"Constructor alternativ <code>@classmethod def din_X(cls, x)</code> sau metodă <code>to_Y(self)</code>."},
{c:"c7", q:"Implementarea asocierii multiple în Python", a:"<code>list</code> pentru asociere ordonată, <code>set</code> pentru neordonată, sau o <b>clasă nouă</b> pentru m:n cu atribute proprii."},

{c:"c8", q:"Apelul constructorului bazei în Python", a:"Nu este automat dacă derivata are <code>__init__</code> — se apelează explicit prin <code>super().__init__(...)</code>."},
{c:"c8", q:"Verificarea relației de moștenire la rulare", a:"<code>isinstance(obj, Clasa)</code> și <code>issubclass(Derivata, Baza)</code>."},
{c:"c8", q:"Agregarea recursivă în Python", a:"<code>self.sef = sef</code> (implicit <code>None</code>) — toate variabilele sunt deja referințe."},

{c:"c9", q:"Cum rezolvă Python problema diamantului?", a:"Prin <b>MRO (C3 Linearization)</b>, inspectabil cu <code>Clasa.mro()</code>, combinat cu <code>super()</code> cooperativ."},
{c:"c9", q:"Legarea metodelor în Python", a:"<b>Toate metodele sunt virtuale</b> (legare dinamică implicită, la execuție)."},
{c:"c9", q:"Cum se scrie o clasă abstractă în Python?", a:"<code>from abc import ABC, abstractmethod</code> → <code>class Figura(ABC):</code> + <code>@abstractmethod</code>. Instanțierea ridică <code>TypeError</code>."},

{c:"c10", q:"Ce este Duck Typing?", a:"Polimorfism fără bază comună: contează doar dacă obiectul are metoda cerută (ex. <code>arie()</code>)."},
{c:"c10", q:"<code>__str__</code> vs <code>__repr__</code>", a:"<code>__str__</code>: afișare pentru utilizator (<code>print</code>); <code>__repr__</code>: reprezentare tehnică/debug (în liste și consolă)."},
{c:"c10", q:"De ce folosim <code>with open(...) as f:</code>?", a:"Închide automat fișierul la ieșirea din bloc (context manager), chiar dacă apare o excepție."},

{c:"c11", q:"Clase generice în Python", a:"<code>T = TypeVar('T')</code> și <code>class Triplet(Generic[T]):</code> (sau <code>class Triplet[T]:</code> în Python 3.12+). Verificate static de mypy/IDE."},
{c:"c11", q:"Abstract Factory în Python", a:"FabricaAbstractă și ProdusAbstract moștenesc din <code>ABC</code> cu <code>@abstractmethod</code>; clientul folosește doar interfețele abstracte."}
];

// Exerciții practice în Python (echivalentele temelor din curs)
window.PRACTICE_PY = [
{c:"c3", title:"Clasa Rational cu parametri impliciți", task:"Implementați clasa <b>Rational</b> (numărător, numitor) cu <code>__init__(self, m=0, n=1)</code>, <code>__str__</code> și proprietăți cu validare (numitor ≠ 0).",
 sol:`class Rational:
    def __init__(self, m=0, n=1):
        if n == 0:
            raise ValueError("Numitorul nu poate fi 0")
        self._m = m
        self._n = n

    @property
    def n(self):
        return self._n

    @n.setter
    def n(self, val):
        if val == 0:
            raise ValueError("Numitorul nu poate fi 0")
        self._n = val

    def __str__(self):
        return f"{self._m}/{self._n}"

q1, q2, q3 = Rational(3, 4), Rational(5), Rational()
print(q1, q2, q3)   # 3/4 5/1 0/1`},
{c:"c4", title:"Clasa Persoana cu copiere adâncă", task:"Clasa <b>Persoana</b> are atributul mutabil <code>note</code> (listă). Demonstrați diferența dintre referință, <code>copy.copy</code> și <code>copy.deepcopy</code> (sau implementați <code>__copy__</code>).",
 sol:`import copy

class Persoana:
    def __init__(self, cod, nume, note=None):
        self.cod = cod
        self.nume = nume
        self.note = [] if note is None else list(note)

    def __copy__(self):
        return Persoana(self.cod, self.nume, list(self.note))

    def __str__(self):
        return f"{self.cod} {self.nume}: {self.note}"

p1 = Persoana(1, "Ana", [9, 10])
p2 = copy.copy(p1)        # apelează __copy__ -> listă nouă
p1.note.append(8)
print(p1)                 # 1 Ana: [9, 10, 8]
print(p2)                 # 1 Ana: [9, 10]`},
{c:"c5", title:"Clasa Complex cu operatori + - * / și += ", task:"Implementați clasa <b>Complex</b> cu <code>__add__</code>, <code>__radd__</code>, <code>__sub__</code>, <code>__mul__</code>, <code>__truediv__</code> și <code>__iadd__</code>, astfel încât să meargă și <code>2.0 + a</code>.",
 sol:`class Complex:
    def __init__(self, re=0.0, im=0.0):
        self.re, self.im = float(re), float(im)

    @staticmethod
    def _conv(x):
        return x if isinstance(x, Complex) else Complex(x, 0)

    def __add__(self, other):
        o = self._conv(other)
        return Complex(self.re + o.re, self.im + o.im)

    def __radd__(self, other):
        return self.__add__(other)

    def __sub__(self, other):
        o = self._conv(other)
        return Complex(self.re - o.re, self.im - o.im)

    def __mul__(self, other):
        o = self._conv(other)
        return Complex(self.re * o.re - self.im * o.im,
                       self.re * o.im + self.im * o.re)

    def __truediv__(self, other):
        o = self._conv(other)
        d = o.re ** 2 + o.im ** 2
        return Complex((self.re * o.re + self.im * o.im) / d,
                       (self.im * o.re - self.re * o.im) / d)

    def __iadd__(self, other):
        o = self._conv(other)
        self.re += o.re
        self.im += o.im
        return self

    def __str__(self):
        sign = "+" if self.im >= 0 else ""
        return f"{self.re}{sign}{self.im}i"

a, b = Complex(1, 2), Complex(3, -1)
print(a + b, a * b, 2.0 + a)`},
{c:"c5", title:"Clasa Marfa cu atribut de clasă", task:"Definiți clasa <b>Marfa</b> cu atributul de clasă <code>cod_gestiune</code> și <code>@classmethod</code> <code>schimba_gestiune</code>.",
 sol:`class Marfa:
    cod_gestiune = 1

    def __init__(self, denumire):
        self.denumire = denumire

    @classmethod
    def schimba_gestiune(cls, cod):
        cls.cod_gestiune = cod

print(Marfa.cod_gestiune)     # 1
Marfa.schimba_gestiune(7)
m = Marfa("Caiet")
print(m.cod_gestiune)         # 7`},
{c:"c6", title:"Clasa Ceas cu += și -=", task:"Implementați clasa <b>Ceas</b> cu operatorii <code>+=</code> (<code>__iadd__</code>) și <code>-=</code> (<code>__isub__</code>) pentru secunde.",
 sol:`class Ceas:
    def __init__(self, secunde=0):
        self.secunde = secunde

    def __iadd__(self, delta):
        self.secunde += delta
        return self

    def __isub__(self, delta):
        self.secunde -= delta
        return self

    def __str__(self):
        return f"{self.secunde}s"

c = Ceas(1200)
c += 1
print(c)   # 1201s
c -= 1
print(c)   # 1200s`},
{c:"c7", title:"Conversie UnghiRadian → UnghiGrade", task:"Realizați conversia din <b>UnghiRadian</b> în <b>UnghiGrade</b> printr-o metodă <code>to_grade()</code> și printr-un <code>@classmethod</code> <code>din_radiani()</code>.",
 sol:`import math

class UnghiRadian:
    def __init__(self, rad=0.0):
        self.rad = rad

    def to_grade(self):
        return UnghiGrade(math.degrees(self.rad))

class UnghiGrade:
    def __init__(self, grade=0.0):
        self.grade = grade

    @classmethod
    def din_radiani(cls, u: UnghiRadian):
        return cls(math.degrees(u.rad))

    def __str__(self):
        return f"{self.grade:.1f} grade"

r = UnghiRadian(math.pi / 2)
print(r.to_grade())
print(UnghiGrade.din_radiani(r))`},
{c:"c8", title:"Persoana și Student (moștenire + super)", task:"Definiți clasa de bază <b>Persoana</b> (nume, vârstă) și derivata <b>Student</b> (nr_matricol), apelând <code>super().__init__</code>.",
 sol:`class Persoana:
    def __init__(self, nume, varsta):
        self._nume = nume
        self._varsta = varsta

    def __str__(self):
        return f"{self._nume}, {self._varsta} ani"

class Student(Persoana):
    def __init__(self, nume, varsta, nr_matricol):
        super().__init__(nume, varsta)
        self.nr_matricol = nr_matricol

    def __str__(self):
        return f"{super().__str__()}, matricol {self.nr_matricol}"

s = Student("Ana", 20, 1234)
print(s)
print(isinstance(s, Persoana))   # True`},
{c:"c10", title:"Ierarhia Figura cu ABC și @abstractmethod", task:"Implementați ierarhia abstractă <b>Figura</b> → <b>Cerc</b>, <b>Patrat</b>, <b>Triunghi</b> cu metodele abstracte <code>arie()</code> și <code>perimetru()</code>.",
 sol:`from abc import ABC, abstractmethod
import math

class Figura(ABC):
    @abstractmethod
    def arie(self) -> float: pass

    @abstractmethod
    def perimetru(self) -> float: pass

class Cerc(Figura):
    def __init__(self, r): self.r = r
    def arie(self): return 3.14 * self.r ** 2
    def perimetru(self): return 2 * 3.14 * self.r

class Patrat(Figura):
    def __init__(self, l): self.l = l
    def arie(self): return self.l ** 2
    def perimetru(self): return 4 * self.l

class Triunghi(Figura):
    def __init__(self, a, b, c): self.a, self.b, self.c = a, b, c
    def perimetru(self): return self.a + self.b + self.c
    def arie(self):
        p = self.perimetru() / 2
        return math.sqrt(p * (p - self.a) * (p - self.b) * (p - self.c))

for f in [Cerc(1), Patrat(2), Triunghi(3, 4, 5)]:
    print(f"{type(f).__name__}: arie={f.arie():.2f}, perimetru={f.perimetru():.2f}")`},
{c:"c11", title:"Automobil cu Abstract Factory (Python)", task:"Creați automobile folosind <b>Abstract Factory</b> cu <code>ABC</code>: fabrici <code>FabricaDacia</code> și <code>FabricaBMW</code> care produc <code>Motor</code> și <code>Caroserie</code>.",
 sol:`from abc import ABC, abstractmethod

class Motor(ABC):
    @abstractmethod
    def info(self): pass

class Caroserie(ABC):
    @abstractmethod
    def info(self): pass

class MotorDacia(Motor):
    def info(self): print("Motor Dacia")
class MotorBMW(Motor):
    def info(self): print("Motor BMW")
class CaroserieDacia(Caroserie):
    def info(self): print("Caroserie Dacia")
class CaroserieBMW(Caroserie):
    def info(self): print("Caroserie BMW")

class FabricaAuto(ABC):
    @abstractmethod
    def creare_motor(self) -> Motor: pass
    @abstractmethod
    def creare_caroserie(self) -> Caroserie: pass

class FabricaDacia(FabricaAuto):
    def creare_motor(self): return MotorDacia()
    def creare_caroserie(self): return CaroserieDacia()

class FabricaBMW(FabricaAuto):
    def creare_motor(self): return MotorBMW()
    def creare_caroserie(self): return CaroserieBMW()

def asambleaza(f: FabricaAuto):
    f.creare_motor().info()
    f.creare_caroserie().info()

asambleaza(FabricaDacia())
asambleaza(FabricaBMW())`}
];
