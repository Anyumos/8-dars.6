// 1-masala
function identity<T>(value: T): T {
  return value;
}

const a = identity(10);
const b = identity("salom");
const c = identity(true);

// 2-masala
function firstElement<T>(arr: T[]): T | undefined {
  return arr[0];
}

const firstNum = firstElement([1, 2, 3]);
const firstStr = firstElement(["a", "b", "c"]);

// 3-masala
function lastElement<T>(arr: T[]): T | undefined {
  return arr[arr.length - 1];
}

const last = lastElement([10, 20, 30]);

// 4-masala
interface KeyValue<K, V> {
  key: K;
  value: V;
}

const user: KeyValue<number, string> = {
  key: 1,
  value: "Salom"
};

// 5-masala
function getLength<T extends { length: number }>(value: T): number {
  return value.length;
}

getLength("hello");
getLength([1, 2, 3]);

// 6-masala
function minNumber(arr: number[]): number | undefined {
  return arr.length ? Math.min(...arr) : undefined;
}

minNumber([5, 2, 9]);

// 1-masala
function mergeObjects<T, U>(obj1: T, obj2: U): T & U {
  return { ...obj1, ...obj2 };
}

const merged = mergeObjects({ name: "Ali" }, { age: 18 });

// 2-masala
function sortArray<T extends number | string>(arr: T[]): T[] {
  return [...arr].sort();
}

sortArray([3, 1, 2]);
sortArray(["c", "a", "b"]);

// 3-masala
interface Database<T> {
  data: T[];
  create(item: T): void;
  read(): T[];
  delete(index: number): void;
}

class SimpleDB<T> implements Database<T> {
  data: T[] = [];

  create(item: T) {
    this.data.push(item);
  }

  read() {
    return this.data;
  }

  delete(index: number) {
    this.data.splice(index, 1);
  }
}

const db = new SimpleDB<string>();
db.create("Olma");
db.create("Banan");
db.delete(0);

// 4-masala
class ArrayManager<T> {
  private items: T[] = [];

  add(item: T) {
    this.items.push(item);
  }

  remove(index: number) {
    this.items.splice(index, 1);
  }

  length(): number {
    return this.items.length;
  }
}

const manager = new ArrayManager<number>();
manager.add(10);
manager.add(20);
manager.remove(0);

// 5-masala
function printValue<T extends number | string>(value: T): T {
  return value;
}

printValue(100);
printValue("hello");

// 6-masala
function uniqueArray<T>(arr: T[]): T[] {
  return Array.from(new Set(arr));
}

uniqueArray([1, 1, 2, 3, 3]);

// 1-masala
class KeyValueStore<K, V> {
  private store = new Map<K, V>();

  set(key: K, value: V): void {
    this.store.set(key, value);
  }

  get(key: K): V | undefined {
    return this.store.get(key);
  }
}

const kv = new KeyValueStore<number, string>();
kv.set(1, "Apple");
kv.set(2, "Banana");

kv.get(1);

// 2-masala
class Stack<T> {
  private items: T[] = [];
  constructor(private maxSize: number) {}

  push(item: T): void {
    if (this.isFull()) throw new Error("Stack to‘liq");
    this.items.push(item);
  }

  pop(): T | undefined {
    return this.items.pop();
  }

  peek(): T | undefined {
    return this.items[this.items.length - 1];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  isFull(): boolean {
    return this.items.length === this.maxSize;
  }
}

const stack = new Stack<number>(3);
stack.push(10);
stack.push(20);
stack.peek();
stack.pop();

// 3-masala
function groupBy<T, K extends string | number>(
  arr: T[],
  keyFn: (item: T) => K
): Record<K, T[]> {
  return arr.reduce((acc, item) => {
    const key = keyFn(item);
    (acc[key] ||= []).push(item);
    return acc;
  }, {} as Record<K, T[]>);
}

groupBy(
  ["apple", "banana", "avocado"],
  word => word[0]
);

// 4-masala
function mergeKeyValue<K1, V1, K2, V2>(
  a: { key: K1; value: V1 },
  b: { key: K2; value: V2 }
) {
  return { ...a, ...b };
}

mergeKeyValue(
  { key: 1, value: "one" },
  { key: "two", value: 2 }
);

// 5-masala
class LimitedArray<T> {
  private items: T[] = [];

  constructor(private maxLength: number) {}

  add(item: T) {
    if (this.items.length >= this.maxLength) {
      throw new Error("Maksimal uzunlikdan oshdi");
    }
    this.items.push(item);
  }

  getAll(): T[] {
    return this.items;
  }
}

const arr = new LimitedArray<number>(2);
arr.add(1);
arr.add(2);

// 1-masala
class Queue<T> {
  private items: T[] = [];

  constructor(private maxSize: number) {}

  enqueue(item: T) {
    if (this.isFull()) throw new Error("Queue to‘liq");
    this.items.push(item);
  }

  dequeue(): T | undefined {
    return this.items.shift();
  }

  front(): T | undefined {
    return this.items[0];
  }

  isEmpty(): boolean {
    return this.items.length === 0;
  }

  isFull(): boolean {
    return this.items.length === this.maxSize;
  }
}

const queue = new Queue<string>(2);
queue.enqueue("A");
queue.enqueue("B");
queue.dequeue();

// 2=-masala
interface NestedObject<T> {
  value: T;
  children?: NestedObject<T>[];
}

function collectValues<T>(obj: NestedObject<T>): T[] {
  return [
    obj.value,
    ...(obj.children?.flatMap(collectValues) || [])
  ];
}

const tree: NestedObject<number> = {
  value: 1,
  children: [{ value: 2 }, { value: 3 }]
};

collectValues(tree);

// 3-masala
function filterByType<T>(
  arr: any[],
  typeGuard: (item: any) => item is T
): T[] {
  return arr.filter(typeGuard);
}

filterByType<number>(
  [1, "a", 2, "b"],
  (x): x is number => typeof x === "number"
);

// 4-masala
function unique<T>(arr: T[]): T[] {
  return [...new Set(arr)];
}

unique([1, 1, 2, 3, 3]);

// 5-masala
class Storage<K, V> {
  private data = new Map<K, V>();

  set(key: K, value: V) {
    this.data.set(key, value);
  }

  get(key: K): V | undefined {
    return this.data.get(key);
  }
}

const iva = new Storage<string, number>();
iva.set("age", 18);
iva.get("age");





















