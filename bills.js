const BILLS = [
{
  id: 1,
  question: "Реализовать шифр Цезаря: сдвинуть все буквы строки на K позиций вправо (только латиница). Цифры и пробелы оставить без изменений",
  code: String.raw`#Алгоритм — точная последовательность действий для решения задачи
# Дискретность — разбиение процесса на отдельные шаги
# Определенность — каждый шаг точен и однозначен
# Результативность — завершение за конечное число шагов с ответом
# Массовость — решение целого класса задач с разными данными

# Реализовать шифр Цезаря: сдвинуть все буквы строки на K позиций вправо (только латиница). Цифры и пробелы оставить без изменений

def caesar(text, k):
    result = ""
    for char in text:
        if 'a' <= char <= 'z':
            result += chr((ord(char) - ord('a') + k) % 26 + ord('a'))
        elif 'A' <= char <= 'Z':
            result += chr((ord(char) - ord('A') + k) % 26 + ord('A'))
        else:
            result += char
    return result

s = input("Введите строку: ")
k = int(input("Введите сдвиг K: "))
print("Результат:", caesar(s, k))
`,
  inputs: [
    { label: "Введите строку", placeholder: "Hello, World!" },
    { label: "Введите сдвиг K", placeholder: "3" }
  ]
},
{
  id: 2,
  question: "Подсчитать в строке количество гласных, согласных латинских букв и цифр. Остальные символы игнорировать. Вывести статистику",
  code: String.raw`# Словесное описание — запись на обычном языке (многословно)
# Псевдокод - полуформальный код без строгих правил синтаксиса
# Блок-схемы - графические фигуры (овал - старт/стоп,
# прямоугольник — действие, ромб — условие), соединенные стрелками.

#  Подсчитать в строке количество гласных, согласных латинских букв и цифр. Остальные символы игнорировать. Вывести статистику

text = input("Введите строку: ")

glasn_set = set("aeiouyAEIOUY")
glasn = 0
sogl = 0
digits = 0

for char in text:
    if char.isdigit():
        digits += 1
    elif "a" <= char.lower() <= "z":
        if char in glasn_set:
            glasn += 1
        else:
            sogl += 1

print(f"Гласных: {glasn}")
print(f"Согласных: {sogl}")
print(f"Цифр: {digits}")
`,
  inputs: [{ label: "Введите строку", placeholder: "Hello 123" }]
},
{
  id: 3,
  question: "Класс Fraction: числитель и знаменатель. Метод add(other) складывает две дроби. Реализовать сокращение дроби и вывод a/b",
  code: String.raw`# Следование - выполнение команд строго сверху вниз.
# Ветвление - выбор пути в зависимости от условия (if-else)
# Цикл - повторение действий, пока истинно условие (while, for).

# Класс Fraction: числитель и знаменатель. Метод add(other) складывает две дроби. Реализовать сокращение дроби и вывод a/b

import math

class Fraction:
    def __init__(self, num, denum):
        beb = math.gcd(num, denum)
        self.num = num // beb
        self.denum = denum // beb

    def add(self,beb2):
        beb3 =self.num * beb2.denum + beb2.num * self.denum
        beb4 = self.denum * beb2.denum
        return Fraction(beb3, beb4)

    def __str__(self):
        return f"{self.num}/{self.denum}"
print(Fraction(1, 8).add(Fraction(1, 4)))
`,
  inputs: []
},
{
  id: 4,
  question: "Найти пересечение и объединение двух списков целых чисел. Результат вывести как отсортированные списки без дубликатов",
  code: String.raw`#Данные - информация для обработки ПК
#Тип определяет значения и операции
#int - целые числа (5, -10)
#float - дробные числа(3.14)
#str - строки в кавычках ('abc')
#bool - логический тип (True, False)

# Найти пересечение и объединение двух списков целых чисел. Результат вывести как отсортированные списки без дубликатов

l1 = {1,2,3,4}
l2 = {3,4,5,6}
print('первый список', l1)
print('второй список', l2)
print('объединение', l1 | l2)
print('пересечение', l1 & l2)

#или

list1 = [1,2,3,4]
list2 = [3,4,5,6]

beb1 = sorted(list(set(list1) & set(list2)))
beb2 = sorted(list(set(list1) | set(list2)))

print("Пересечение:", beb1)
print("Объединение:", beb2)
`,
  inputs: []
},
{
  id: 5,
  question: "Прочитать из файла data.txt строки с числами (по одному в строке). Вычислить среднее арифметическое и количество чисел, превышающих среднее",
  code: String.raw`# Список (list) - упорядоченная изменяемая коллекция по индексу [1, 2]
# Словарь (dict) - пары «ключ: значение» для быстрого поиска {'a': 1}
# Множество (set) - неупорядоченная коллекция без дубликатов {1, 2}

# Прочитать из файла data.txt строки с числами (по одному в строке). Вычислить среднее арифметическое и количество чисел, превышающих среднее

with open("data.txt", "r", encoding="utf-8") as file:
    numbers = [float(line.strip()) for line in file if line.strip()]

avg = sum(numbers) / len(numbers)
count_above = sum(1 for x in numbers if x > avg)

print(f"Среднее арифметическое: {avg}")
print(f"Количество чисел больше среднего: {count_above}")
`,
  inputs: [],
  files: [{ name: "data.txt", content: "10\n20\n30\n40\n50" }]
},
{
  id: 6,
  question: "Определить четверть плоскости для точки с координатами (x, y). Если точка лежит на оси, вывести соответствующее сообщение. Проверить, что введены числа",
  code: String.raw`# Методы сортировки данных: понятие сортировки, алгоритм сортировки пузырьком и выбором
# Сортировка — упорядочивание элементов по возрастанию или убыванию
# Пузырьком — попарный обмен соседних элементов, больший идет в конец
# Выбором — поиск минимального элемента и обмен с первым неотсортированным

# Определить четверть плоскости для точки с координатами (x, y). Если точка лежит на оси, вывести соответствующее сообщение. Проверить, что введены числа

try:
    x = float(input("Введите x: "))
    y = float(input("Введите y: "))

    if x == 0 and y == 0:
        print("Точка в начале координат")
    elif x == 0:
        print("Точка лежит на оси Y")
    elif y == 0:
        print("Точка лежит на оси X")
    elif x > 0 and y > 0:
        print("I четверть")
    elif x < 0 and y > 0:
        print("II четверть")
    elif x < 0 and y < 0:
        print("III четверть")
    else:
        print("IV четверть")
except ValueError:
    print("Ошибка: введены не числа!")
`,
  inputs: [
    { label: "Введите x", placeholder: "3" },
    { label: "Введите y", placeholder: "-2" }
  ]
},
{
  id: 7,
  question: "Составить словарь, где ключ – слово из текста, значение – длина этого слова. Вывести словарь. Повторяющиеся слова хранить один раз",
  code: String.raw`# and (И) - True, только если оба истинны (1 and 1 = 1)
# or (ИЛИ) - True, если истинно хотя бы одно (1 or 0 = 1)
# not (НЕ) - инверсия значения (not True = False).

# Составить словарь, где ключ – слово из текста, значение – длина этого слова. Вывести словарь. Повторяющиеся слова хранить один раз

text = input('введи букавы: ')
word_len = {word: len(word) for word in text.split()}
print(word_len)
`,
  inputs: [{ label: "Введи слова", placeholder: "привет мир привет" }]
},
{
  id: 8,
  question: "Жадный алгоритм выдачи суммы: по заданной сумме и списку номиналов вывести минимальное количество купюр/монет. Проверить достижимость суммы",
  code: String.raw`# Эволюция: машинные коды -> ассемблер -> языки высокого уровня
# Классификация: низкого/высокого уровня; компилируемые/интерпретируемые
# Место Python: высокоуровневый, интерпретируемый, ООП, динамическая типизация

# Жадный алгоритм выдачи суммы: по заданной сумме и списку номиналов вывести минимальное количество купюр/монет. Проверить достижимость суммы

def coin_change(amount, coins):
    coins.sort(reverse=True)
    count = 0
    for coin in coins:
        count += amount // coin
        amount %= coin
    print(count if amount == 0 else "Невозможно набрать сумму, заданными номиналами")
coin_change(28, [10, 5, 2, 1])
`,
  inputs: []
},
{
  id: 9,
  question: "Вычислить сумму элементов главной и побочной диагонали квадратной матрицы. Проверить, что матрица действительно квадратная",
  code: String.raw`# Компилятор переводит код в машинный целиком до запуска (C++)
# Интерпретатор выполняет код построчно. Python компилирует в байт-код (.pyc), который читает виртуальная машина (PVM)
# IDE - среда с редактором и отладчиком (PyCharm, VS Code).

# Вычислить сумму элементов главной и побочной диагонали квадратной матрицы. Проверить, что матрица действительно квадратная

matrix = [
    [1, 2],
    [3, 4]
]

n = len(matrix)
if all(len(row) == n for row in matrix):
    main_diag = sum(matrix[i][i] for i in range(n))
    sec_diag = sum(matrix[i][n - 1 - i] for i in range(n))
    print("Главная диагональ:", main_diag)
    print("Побочная диагональ:", sec_diag)
else:
    print("Матрица не является квадратной")
`,
  inputs: []
},
{
  id: 10,
  question: "Класс BankAccount: инкапсулированный баланс. Методы deposit(amount), withdraw(amount). Запретить отрицательные суммы и уход в минус",
  code: String.raw`# Структурное - без goto (следование, ветвление, цикл)
# Модульное — деление на функции и файлы. ООП — программа из объектов
# ЖЦ ПО: анализ -> проектирование -> код -> тесты -> внедрение -> поддержка

# Класс BankAccount: инкапсулированный баланс. Методы deposit(amount), withdraw(amount). Запретить отрицательные суммы и уход в минус

class BankAccount:
    def __init__(self, balance=0):
        self.__balance = max(0, balance)

    def deposit(self, amount):
        if amount > 0:
            self.__balance += amount

    def withdraw(self, amount):
        if 0 < amount <= self.__balance:
            self.__balance -= amount

    def get_balance(self):
        return self.__balance

acc = BankAccount(100)
acc.deposit(50)
acc.withdraw(30)
print(acc.get_balance())  # выведет 120
`,
  inputs: []
},
{
  id: 11,
  question: "Проверить, является ли год високосным. Вывести количество дней в феврале для этого года. Год должен быть > 0",
  code: String.raw`#Скрипт — файл с кодом (.py), выполняемый сверху вниз
#PEP 8: отступ 4 пробела, длина строки до 79 символов, имена snake_case.
#input() читает строку с клавиатуры, print() выводит данные на экран.

# Проверить, является ли год високосным. Вывести количество дней в феврале для этого года. Год должен быть > 0

year = int(input('Введите год: '))
if year <= 0:
    print('Год должен быть больше 0')
else:
    if (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0):
        print('Високосный, 29 дней')
    else:
        print('Не високосный, 28 дней')
`,
  inputs: [{ label: "Введите год", placeholder: "2024" }]
},
{
  id: 12,
  question: "Найти НОД двух целых чисел алгоритмом Евклида (через цикл while). Вывести результат. Обработать случай, когда оба числа равны 0",
  code: String.raw`# Переменная — ссылка на объект в памяти. Константы пишут ЗАГЛАВНЫМИ
# Динамическая типизация — тип определяется автоматически при присваивании (=) и может меняться по ходу программы.

# Найти НОД двух целых чисел алгоритмом Евклида (через цикл while). Вывести результат. Обработать случай, когда оба числа равны 0

a = abs(int(input('Введите первое число: ')))
b = abs(int(input('Введите второе число: ')))

if a == 0 and b == 0:
    print('НОД не определен для двух нулей')
else:
    while b != 0:
        a, b = b, a % b
    print('НОД:', a)
`,
  inputs: [
    { label: "Первое число", placeholder: "48" },
    { label: "Второе число", placeholder: "18" }
  ]
},
{
  id: 13,
  question: "Реализовать сортировку выбором (Selection Sort) для списка целых чисел. Вывести исходный и отсортированный списки",
  code: String.raw`# Арифметика: +, -, *, /, ** (степень), // (деление нацело), % (остаток)
# Сравнение: ==, !=, <, >, <=, >= (возвращают bool)
# Логические: and, or, not

# Реализовать сортировку выбором (Selection Sort) для списка целых чисел. Вывести исходный и отсортированный списки

nums = [64, 25, 12, 22, 11]
print('Исходный:', nums)

n = len(nums)
for i in range(n):
    min_idx = i
    for j in range(i + 1, n):
        if nums[j] < nums[min_idx]:
            min_idx = j
    nums[i], nums[min_idx] = nums[min_idx], nums[i]

print('Отсортированный:', nums)
`,
  inputs: []
},
{
  id: 14,
  question: "Вычислить сумму цифр натурального числа без преобразования в строку. Вывести результат. Проверить, что число > 0",
  code: String.raw`# Сокращенная: только if. Полная: if и else
# Вложенные: if внутри другого if (с отступом)
# if-elif-else: цепочка проверок нескольких условий подряд.

# Вычислить сумму цифр натурального числа без преобразования в строку. Вывести результат. Проверить, что число > 0

n = int(input('Введите натуральное число: '))
if n <= 0:
    print('Число должно быть больше 0')
else:
    total = 0
    while n > 0:
        total += n % 10
        n //= 10
    print('Сумма цифр:', total)
`,
  inputs: [{ label: "Натуральное число", placeholder: "1234" }]
},
{
  id: 15,
  question: "Выровнять вложенный список глубины 2 (список списков) в плоский список. Не использовать рекурсию",
  code: String.raw`# Цикл while выполняет тело, пока условие истинно
# Блок else после while срабатывает один раз, если цикл завершился штатно (без прерывания оператором break)

# Выровнять вложенный список глубины 2 (список списков) в плоский список. Не использовать рекурсию

nested_list = [[1, 2, 3], [4, 5], [6, 7, 8, 9]]
flat_list = []

for sublist in nested_list:
    for item in sublist:
        flat_list.append(item)

print("Плоский список:", flat_list)
`,
  inputs: []
},
{
  id: 16,
  question: "Проверить пароль на соответствие правилам: длина >= 8, хотя бы одна заглавная, одна строчная буква и одна цифра. Вывести True/False",
  code: String.raw`# for перебирает элементы итерируемого объекта (списка, строки)
# range(start, stop, step) генерирует последовательность целых чисел
# break — выход из цикла; continue — пропуск текущей итерации.

# Проверить пароль на соответствие правилам: длина >= 8, хотя бы одна заглавная, одна строчная буква и одна цифра. Вывести True/False

password = input("Введите пароль: ")

has_len = len(password) >= 8
has_upper = any(c.isupper() for c in password)
has_lower = any(c.islower() for c in password)
has_digit = any(c.isdigit() for c in password)

print(has_len and has_upper and has_lower and has_digit)
`,
  inputs: [{ label: "Введите пароль", placeholder: "Passw0rd!" }]
},
{
  id: 17,
  question: "Написать функцию, вычисляющую площадь и периметр прямоугольника по двум сторонам. Если хотя бы одна сторона <= 0, вернуть сообщение об ошибке",
  code: String.raw`# Создание: a = [1, 2, 3]
# Индексация с 0 (a[0]), с конца с -1 (a[-1])
# Срез: a[start:stop:step] возвращает часть списка. • Методы: append(), insert(), pop(), remove(), sort(), reverse()

# Написать функцию, вычисляющую площадь и периметр прямоугольника по двум сторонам. Если хотя бы одна сторона <= 0, вернуть сообщение об ошибке

def rect_info(a, b):
    if a <= 0 or b <= 0:
        return "Ошибка: стороны должны быть > 0"
    return f"Площадь: {a * b}, периметр: {2 * (a + b)}"

a = int(input("Введите сторону a: "))
b = int(input("Введите сторону b: "))
print(rect_info(a, b))
`,
  inputs: [
    { label: "Сторона a", placeholder: "4" },
    { label: "Сторона b", placeholder: "5" }
  ]
},
{
  id: 18,
  question: "Создать класс Point с атрибутами x, y. Метод distance_to(other) вычисляет расстояние до другой точки. Реализовать __str__",
  code: String.raw`# Поиск: оператор in или цикл; сумма: функция sum(); сортировка: sort()
# Генератор списка: компактное создание [x*2 for x in range(5) if x > 0]

# Создать класс Point с атрибутами x, y. Метод distance_to(other) вычисляет расстояние до другой точки. Реализовать __str__

import math

class Point:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    def distance_to(self, other):
        return math.hypot(self.x - other.x, self.y - other.y)

    def __str__(self):
        return f"Point({self.x}, {self.y})"

p1 = Point(0, 0)
p2 = Point(3, 4)
print(p1, p2)
print("Расстояние:", p1.distance_to(p2))
`,
  inputs: []
},
{
  id: 19,
  question: "Слить два заранее отсортированных списка в один отсортированный список. Запрещено использовать sort()/sorted()",
  code: String.raw`# str — неизменяемая последовательность символов
# Операции: склейка (+), повторение (*), длина len(), срезы
# f-строки: подстановка переменных внутрь текста f'Привет, {name}'

# Слить два заранее отсортированных списка в один отсортированный список. Запрещено использовать sort()/sorted()

a = [1, 3, 5, 7]
b = [2, 4, 6, 8, 10]
result = []
i = j = 0

while i < len(a) and j < len(b):
    if a[i] < b[j]:
        result.append(a[i])
        i += 1
    else:
        result.append(b[j])
        j += 1

result.extend(a[i:])
result.extend(b[j:])
print("Результат:", result)
`,
  inputs: []
},
{
  id: 20,
  question: "Проверить, является ли введённая строка палиндромом. Игнорировать пробелы, знаки препинания и регистр",
  code: String.raw`# find(sub) — индекс подстроки (или -1); replace(old, new) — замена
# split(sep) — разбивает строку в список по разделителю
# sep.join(list) — собирает список строк в одну строку.

# Проверить, является ли введённая строка палиндромом. Игнорировать пробелы, знаки препинания и регистр

text = input("Введите текст: ")
clean = "".join(c.lower() for c in text if c.isalnum())
print(clean == clean[::-1])
`,
  inputs: [{ label: "Введите текст", placeholder: "А роза упала на лапу Азора" }]
},
{
  id: 21,
  question: "Базовый класс Animal с методом speak(). Наследники Dog и Cat переопределяют метод. Продемонстрировать работу через список объектов",
  code: String.raw`#  dict — пары ключ:значение ({'a': 1}), методы keys(), values(), items(), get()
#  set — уникальные элементы ({1, 2}), операции &, |, -, методы add(), remove()
#  Хеширование — перевод ключа в числовой код (хеш) для мгновенного поиска; ключами могут быть только неизменяемые типы

# Базовый класс Animal с методом speak(). Наследники Dog и Cat переопределяют метод. Продемонстрировать работу через список объектов

class Animal:
    def speak(self):
        return "Звук животного"

class Dog(Animal):
    def speak(self):
        return "Гав!"

class Cat(Animal):
    def speak(self):
        return "Мяу!"

animals = [Dog(), Cat(), Animal()]
for a in animals:
    print(a.speak())
`,
  inputs: []
},
{
  id: 22,
  question: "Найти элемент, встречающийся в списке чаще всего. Если таких несколько, вывести первый по порядку появления",
  code: String.raw`# Подпрограмма (функция) — именованный блок кода для повторного вызова
# Создается через def имя(параметры):, вызывается по имени()
# return завершает работу функции и возвращает результат

# Найти элемент, встречающийся в списке чаще всего. Если таких несколько, вывести первый по порядку появления

items = [1, 3, 2, 1, 4, 3, 1, 3]
max_count = 0
most_frequent = None

for item in items:
    count = items.count(item)
    if count > max_count:
        max_count = count
        most_frequent = item

print("Чаще всего встречается:", most_frequent)
`,
  inputs: []
},
{
  id: 23,
  question: "Прочитать текстовый файл и создать его копию с добавлением номеров строк в начале: 1: текст..., 2: текст....",
  code: String.raw`# Позиционные передаются строго по порядку параметров f(1, 2)
# Именованные передаются с указанием имени f(b=2, a=1)
# Параметры по умолчанию задаются при объявлении def f(a=10):

# Прочитать текстовый файл и создать его копию с добавлением номеров строк в начале: 1: текст..., 2: текст....

with open("input.txt", "r", encoding="utf-8") as src, open("copy.txt", "w", encoding="utf-8") as dst:
    for idx, line in enumerate(src, start=1):
        dst.write(f"{idx}: {line}")

print('Файл copy.txt создан')
`,
  inputs: [],
  files: [{ name: "input.txt", content: "Первая строка\nВторая строка\nТретья строка" }],
  outputFiles: ["copy.txt"]
},
{
  id: 24,
  question: "Вывести первые N чисел последовательности Фибоначчи в виде списка. N вводится с клавиатуры, N >= 1",
  code: String.raw`# Локальные создаются внутри функции и видны только там
# Глобальные создаются на уровне модуля; для их изменения внутри функции пишут global x
# nonlocal позволяет менять переменную внешней функции из вложенной

# Вывести первые N чисел последовательности Фибоначчи в виде списка. N вводится с клавиатуры, N >= 1

n = int(input("Введите N (N >= 1): "))
fib = [0, 1]

if n == 1:
    print([0])
else:
    while len(fib) < n:
        fib.append(fib[-1] + fib[-2])
    print(fib)
`,
  inputs: [{ label: "Введите N", placeholder: "10" }]
},
{
  id: 25,
  question: "Реализовать сортировку вставками (Insertion Sort) для списка целых чисел. Вывести шаги сортировки не требуются, только результат",
  code: String.raw`# Рекурсия - вызов функцией самой себя
# Обязательны: базовый случай (условие выхода) и рекурсивный шаг. Вызовы складываются в стек памяти
# Удобна для обхода деревьев и вложенных списков любой глубины

# Реализовать сортировку вставками (Insertion Sort) для списка целых чисел. Вывести шаги сортировки не требуются, только результат

nums = [12, 11, 13, 5, 6]

for i in range(1, len(nums)):
    key = nums[i]
    j = i - 1
    while j >= 0 and key < nums[j]:
        nums[j + 1] = nums[j]
        j -= 1
    nums[j + 1] = key

print("Результат:", nums)
`,
  inputs: []
},
{
  id: 26,
  question: "Конвертировать температуру из градусов Цельсия в Фаренгейт и Кельвин. Вывести результаты с округлением до 2 знаков. Обработать нечисловой ввод",
  code: String.raw`# Модуль - отдельный файл .py с кодом; пакет - папка с модулями
# Импорт: import math (весь модуль) или from math import sqrt (часть)
# Стандартная библиотека — встроенные модули (math, random, os, datetime)

# Конвертировать температуру из градусов Цельсия в Фаренгейт и Кельвин. Вывести результаты с округлением до 2 знаков. Обработать нечисловой ввод

try:
    celsius = float(input("Введите температуру в °C: "))
    fahrenheit = celsius * 9 / 5 + 32
    kelvin = celsius + 273.15
    print(f"Фаренгейт: {fahrenheit:.2f}°F")
    print(f"Кельвин: {kelvin:.2f}K")
except ValueError:
    print("Ошибка: введите числовое значение")
`,
  inputs: [{ label: "Температура в °C", placeholder: "25" }]
},
{
  id: 27,
  question: "Написать функцию с произвольным числом аргументов *args, возвращающую сумму только числовых аргументов. Нечисловые игнорировать.",
  code: String.raw`# open(имя, режим) открывает файл, close() закрывает
# Режимы: 'r' (чтение), 'w' (перезапись), 'a' (дозапись), 'b' (бинарный)
# with open(...) as f: автоматически закрывает файл даже при ошибках

# Написать функцию с произвольным числом аргументов *args, возвращающую сумму только числовых аргументов. Нечисловые игнорировать.

def sum_numbers(*args):
    total = 0
    for item in args:
        if isinstance(item, (int, float)) and not isinstance(item, bool):
            total += item
    return total

print(sum_numbers(10, 'привет', 5.5, True, [1, 2], 4))
`,
  inputs: []
},
{
  id: 28,
  question: "Транспонировать матрицу, заданную списком списков. Вывести исходную и полученную матрицы построчно",
  code: String.raw`#  read() — читает весь файл строкой; readline() — одну строку; readlines() — список строк
#  write(str) — записывает строку в файл (перенос \n ставится вручную)

# Транспонировать матрицу, заданную списком списков. Вывести исходную и полученную матрицы построчно

matrix = [
    [1, 2, 3],
    [4, 5, 6]
]

transposed = [[matrix[j][i] for j in range(len(matrix))] for i in range(len(matrix[0]))]

print('Исходная: ')
for row in matrix:
    print(row)

print('Транспонированная: ')
for row in transposed:
    print(row)
`,
  inputs: []
},
{
  id: 29,
  question: "Класс Student: атрибуты name, grades (список). Метод average() и is_passed() (проходной балл >= 60). Валидация оценок 0-100",
  code: String.raw`#  try - опасный код; except ТипОшибки — перехват; finally — выполнится всегда
#  Типы: ValueError, TypeError, ZeroDivisionError, IndexError, FileNotFoundError
#  raise ValueError('текст') — принудительный вызов исключения

# Класс Student: атрибуты name, grades (список). Метод average() и is_passed() (проходной балл >= 60). Валидация оценок 0-100

class Student:
    def __init__(self, name, grades):
        self.name = name
        for g in grades:
            if not (0 <= g <= 100):
                raise ValueError('Оценка должна быть в диапазоне 0–100')
        self.grades = grades

    def average(self):
        return sum(self.grades) / len(self.grades) if self.grades else 0

    def is_passed(self):
        return self.average() >= 60

st = Student('Олег', [70, 85, 90])
print(f'Средний балл: {st.average():.1f}, Сдал: {st.is_passed()}')
`,
  inputs: []
},
{
  id: 30,
  question: "Найти максимальный и минимальный элементы в списке целых чисел и их первые индексы. Не использовать min()/max()",
  code: String.raw`#  pip - менеджер пакетов для установки сторонних библиотек (pip install requests)
#  Виртуальное окружение (venv) - изолированная папка с копией Python и своими версиями библиотек под конкретный проект

# Найти максимальный и минимальный элементы в списке целых чисел и их первые индексы. Не использовать min()/max()

nums = [15, 4, 28, 4, 9, 28]
min_val = max_val = nums[0]
min_idx = max_idx = 0

for i in range(1, len(nums)):
    if nums[i] < min_val:
        min_val = nums[i]
        min_idx = i
    if nums[i] > max_val:
        max_val = nums[i]
        max_idx = i

print(f'Минимум: {min_val} (индекс {min_idx})')
print(f'Максимум: {max_val} (индекс {max_idx})')
`,
  inputs: []
},
{
  id: 31,
  question: "Проверить, является ли строка панграммой (содержит все буквы английского алфавита хотя бы по одному разу). Регистр не учитывать",
  code: String.raw`#  Инкапсуляция - объединение данных и методов в классе, сокрытие деталей
#  Наследование - создание нового класса на основе существующего с переиспользованием кода
#  Полиморфизм - разная реализация одного и того же метода в разных классах

# Проверить, является ли строка панграммой (содержит все буквы английского алфавита хотя бы по одному разу). Регистр не учитывать

text = input('Введите строку: ').lower()
alphabet = set('abcdefghijklmnopqrstuvwxyz')
letters_in_text = set(c for c in text if 'a' <= c <= 'z')

print(alphabet.issubset(letters_in_text))
`,
  inputs: [{ label: "Введите строку", placeholder: "The quick brown fox jumps over the lazy dog" }]
},
{
  id: 32,
  question: "Удалить все дубликаты из списка, сохранив порядок первого появления элементов. Не использовать set() для основной логики",
  code: String.raw`# Класс — шаблон (чертеж); объект (экземпляр) - конкретная сущность по шаблону
# __init__ — конструктор, вызывается автоматически при создании объекта
# self — ссылка на текущий экземпляр класса

# Удалить все дубликаты из списка, сохранив порядок первого появления элементов. Не использовать set() для основной логики

items = [1, 2, 2, 3, 1, 4, 3, 5]
unique_items = []

for item in items:
    if item not in unique_items:
        unique_items.append(item)

print("Без дубликатов:", unique_items)
`,
  inputs: []
},
{
  id: 33,
  question: "Абстрактный класс Shape с методом area(). Наследники Circle, Square. Создать список фигур и вывести площадь каждой",
  code: String.raw`# Атрибут класса общий для всех объектов; атрибут экземпляра (self.x) свой у каждого
# @classmethod принимает класс (cls) и работает с атрибутами класса
# @staticmethod — обычная функция внутри класса без self и cls

# Абстрактный класс Shape с методом area(). Наследники Circle, Square. Создать список фигур и вывести площадь каждой

from abc import ABC, abstractmethod
import math

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass

class Circle(Shape):
    def __init__(self, r):
        self.r = r
    def area(self):
        return math.pi * self.r ** 2

class Square(Shape):
    def __init__(self, side):
        self.side = side
    def area(self):
        return self.side ** 2

shapes = [Circle(3), Square(4)]
for s in shapes:
    print(f"Площадь: {s.area():.2f}")
`,
  inputs: []
},
{
  id: 34,
  question: "По трём сторонам определить тип треугольника: равносторонний, равнобедренный, разносторонний или «не существует». Проверить неравенство треугольника",
  code: String.raw`#  _x (защищенный) - соглашение «не трогать извне»
#  __x (приватный) - искажение имени (name mangling) для защиты отслучайного доступа
#  @property позволяет обращаться к методу как к атрибуту (геттер/сеттер)

# По трём сторонам определить тип треугольника: равносторонний, равнобедренный, разносторонний или «не существует». Проверить неравенство треугольника


a = float(input("Сторона a: "))
b = float(input("Сторона b: "))
c = float(input("Сторона c: "))

if a + b <= c or a + c <= b or b + c <= a or a <= 0 or b <= 0 or c <= 0:
    print("Треугольник не существует")
elif a == b == c:
    print("Равносторонний")
elif a == b or b == c or a == c:
    print("Равнобедренный")
else:
    print("Разносторонний")
`,
  inputs: [
    { label: "Сторона a", placeholder: "3" },
    { label: "Сторона b", placeholder: "3" },
    { label: "Сторона c", placeholder: "3" }
  ]
},
{
  id: 35,
  question: "Реализовать бинарный поиск элемента в отсортированном списке. Вернуть индекс элемента или -1, если не найден",
  code: String.raw`#  Синтаксис: class Child(Parent):
#  super() вызывает методы родительского класса (например, super().__init__())
#  Множественное наследование: class C(A, B): (поиск методов идет по MRO)

# Реализовать бинарный поиск элемента в отсортированном списке. Вернуть индекс элемента или -1, если не найден

def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

nums = [1, 3, 5, 7, 9, 11]
print("Индекс:", binary_search(nums, 7))
`,
  inputs: []
},
{
  id: 36,
  question: "Подсчитать частоту каждого слова в тексте. Игнорировать регистр и знаки препинания. Вывести словарь {слово: количество}",
  code: String.raw`#  Переопределение - создание в наследнике метода с тем же именем, что у родителя
#  Утиная типизация — не важен класс объекта, важно наличие нужного метода («если крякает как утка — это утка»).

# Подсчитать частоту каждого слова в тексте. Игнорировать регистр и знаки препинания. Вывести словарь {слово: количество}

import string

text = input("Введите текст: ").lower()
for p in string.punctuation:
    text = text.replace(p, "")

words = text.split()
freq = {}
for w in words:
    freq[w] = freq.get(w, 0) + 1

print(freq)
`,
  inputs: [{ label: "Введите текст", placeholder: "Привет, мир! Привет" }]
},
{
  id: 37,
  question: "Вычислить факториал числа N итеративно. При N < 0 выбросить ValueError с пояснением",
  code: String.raw`#  Абстрактный класс задает общий интерфейс (шаблон), но нельзя создать его экземпляр
#  Модуль abc (ABC и @abstractmethod) обязывает классы-наследники реализовать все абстрактные методы.

# Вычислить факториал числа N итеративно. При N < 0 выбросить ValueError с пояснением

def factorial(n):
    if n < 0:
        raise ValueError("Факториал отрицательного числа не определен")
    result = 1
    for i in range(2, n + 1):
        result *= i
    return result

n = int(input("Введите число N: "))
print("Факториал:", factorial(n))
`,
  inputs: [{ label: "Введите N", placeholder: "5" }]
},
{
  id: 38,
  question: "Выполнить циклический сдвиг списка влево на K позиций. Если K больше длины списка, сдвигать по модулю длины",
  code: String.raw`# GUI - графический интерфейс (окна, кнопки)
# Событийно-управляемое программирование — программа ждет действий пользователя (клик, ввод) в бесконечном главном цикле (mainloop) и вызывает обработчики

# Выполнить циклический сдвиг списка влево на K позиций. Если K больше длины списка, сдвигать по модулю длины

items = [1, 2, 3, 4, 5]
k = int(input("Введите сдвиг K: "))

if items:
    k = k % len(items)
    shifted = items[k:] + items[:k]
else:
    shifted = []

print("Результат:", shifted)
`,
  inputs: [{ label: "Сдвиг K", placeholder: "2" }]
},
{
  id: 39,
  question: "Создать класс Rectangle с приватными полями __width, __height. Методы area(), perimeter(). Геттеры/сеттеры с проверкой > 0",
  code: String.raw`# Виджеты: Label (метка текста), Entry/LineEdit (поле ввода), Button (кнопка)
# Свойства: текст, цвет, размер, шрифт. События: нажатие (command / clicked)

# Создать класс Rectangle с приватными полями __width, __height. Методы area(), perimeter(). Геттеры/сеттеры с проверкой > 0

class Rectangle:
    def __init__(self, width, height):
        self.set_width(width)
        self.set_height(height)

    def get_width(self):
        return self.__width

    def set_width(self, value):
        if value <= 0:
            raise ValueError("Ширина должна быть > 0")
        self.__width = value

    def get_height(self):
        return self.__height

    def set_height(self, value):
        if value <= 0:
            raise ValueError("Высота должна быть > 0")
        self.__height = value

    def area(self):
        return self.__width * self.__height

    def perimeter(self):
        return 2 * (self.__width + self.__height)

rect = Rectangle(4, 5)
print("Площадь:", rect.area(), "Периметр:", rect.perimeter())
`,
  inputs: []
},
{
  id: 40,
  question: "Записать в файл output.txt содержимое словаря в формате ключ: значение (по одной паре на строку). Ключи и значения строки",
  code: String.raw`# Этапы: импорт библиотеки -> создание окна -> размещение виджетов (pack/grid) -> запуск главного цикла
# В PyQt события работают через сигналы (клик кнопки) и слоты (функции-обработчики): btn.clicked.connect(func)

# Записать в файл output.txt содержимое словаря в формате ключ: значение (по одной паре на строку). Ключи и значения строки

data = {
    "имя": "Олег",
    "город": "Питер",
    "специальность": "Программирование"
}

with open("output.txt", "w", encoding="utf-8") as file:
    for key, value in data.items():
        file.write(f"{key}: {value}\n")
`,
  inputs: [],
  outputFiles: ["output.txt"]
}
];