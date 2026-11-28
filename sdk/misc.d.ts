// © "Сifra" LLC, 2011-2025
// Permission to use, copy, modify, and/or distribute this software for any purpose with or without fee is hereby granted,
// provided that the above copyright notice and this permission notice appear in all copies.
// THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS.
// IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS,
// WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

declare namespace stingray {

	/**
	 * Abstraction representing resettable smart pointer
	 */
	export class SmartPointer {
		public reset(): void;
	}

	/**
	 * Object representing decimal number
	 */
	export class Decimal {
		public constructor(mantissa: number, exponent: number);
		public constructor(str: string);

		public GetMantissa(): number;
		public GetExponent(): number;
		public ToString(): string;
	}

	/**
	 * String object containing translations map
	 */
	export interface TranslatedString {
		GetAnyTranslation(): string;
	}

	/**
	 * Object representing time
	 */
	export interface Time {
		ToIso8601(): string;
	}

	/**
	 * Object representing time interval
	 */
	export interface TimeInterval {
		GetStart(): Time;
		GetEnd(): Time;
	}

}

/**
 * Global function that reads user data with given key from internal storage and deserializes it from json format.
 *
 * @param key - Key that identifies data.
 * @returns Object that will be deserialized from data.
 */
declare function load(key: string): any;

/**
 * Global function that reads user data with given key from internal storage and deserializes it from json format.
 *
 * @param key - Key that identifies data.
 * @param value - Object that will be serialized.
 */
declare function save(key: string, value: any): void;

/**
 * Global function that saves application-specific data to persistent storage.
 * Data is automatically scoped to the current application.
 *
 * @param key - Key that identifies the data.
 * @param value - Value to be stored.
 */
declare function storageSaveValue(key: string, value: any): void;

/**
 * Global function that checks if application-specific data exists in persistent storage.
 *
 * @param key - Key that identifies the data
 * @returns true if the key exists, false otherwise
 */
declare function storageHasValue(key: string): boolean;

/**
 * Global function that loads application-specific data from persistent storage.
 *
 * @param key - Key that identifies the data.
 * @returns The stored value, or undefined if the key doesn't exist.
 */
declare function storageLoadValue(key: string): any;

/**
 * Global function that removes application-specific data from persistent storage.
 *
 * @param key - Key that identifies the data to remove.
 * @returns true if the key was found and removed, false otherwise.
 */
declare function storageRemoveValue(key: string): boolean;

/**
 * Global function that returns the total capacity of the application storage in bytes
 * @returns Total storage capacity in bytes
 */
declare function storageGetCapacity(): number;

/**
 * Global function that returns the amount of free space available in the application storage in bytes
 * @returns Free storage space in bytes
 */
declare function storageGetFreeSpace(): number;

/**
 * Global function that hashes any string data with md5 algorithm.
 *
 * @param str - String data to hash.
 * @returns String representable md5 hash.
 */
declare function md5Hash(str: string): string;

/**
 * Global log functions.
 *
 * @param str:  String data to log.
 */
declare function trace(str: string): void;
declare function debug(str: string): void;
declare function log(str: string): void;
declare function warning(str: string): void;
declare function error(str: string): void;

/**
 * The console object provides access to the debugging console
 */
declare interface Console {

	/**
	 * Method writes an error {@link message} to the console if the {@link assertion} is false. If the assertion is true, nothing happens
	 *
	 * @param assertion - Any boolean expression. If the assertion is false, the message is written to the console.
	 * @param message - Message to be written.
	 */
	assert(assertion: boolean, message: string): void;

	/**
	 * Method starts a timer you can use to track how long an operation takes. When you call {@code console.timeEnd(label)}, console will output elapsed time
	 *
	 * @param label - timer identifier
	 */
	time(label: string): void;

	/**
	 * Method logs the current value of a timer.
	 * @param label - timer identifier
	 */
	timeEnd(label: string): void;

	/**
	 * Method stops a timer with the given label.
	 * @param label - timer identifier
	 */
	timeLog(label: string): void;

	/**
	 * The method logs the number of times that this has been called with the given label
	 * @param label - counter identifier
	 */
	count(label: string): void;

	/**
	 * The method resets counter with the given label
	 * @param label - counter identifier
	 */
	countReset(label: string): void;

	/**
	 * Logger methods with the corresponding log level
	 *
	 * @param args - objects to be printed.
	 */
	log(...args: any[]): void;
	warn(...args: any[]): void;
	error(...args: any[]): void;
	trace(...args: any[]): void;
	debug(...args: any[]): void;
}

declare const console: Console;


/**
 * Generates an event after a set interval, with an option to generate recurring events.
 */
declare interface Timer {
	new(): Timer;

	/**
	 * Method that used to call a function or evaluates an expression after a specified number of milliseconds.
	 *
	 * @param callback - The function that will be executed.
	 * @param timeoutMilliseconds - The number of milliseconds to wait before executing the code.
	 * @param args - The arguments that will be forwarded to the function
	 *
	 * @returns number identifier of async function.
	 */
	setTimeout(callback: (handle: number) => void, timeoutMilliseconds: number, ...args: any[]): number;

	/**
	 * Method that used to clear a timer set with the {@link setTimeout} method.
	 */
	clearTimeout(handle: number): void;

	/**
	 * Method that used to call a function or evaluates an expression at specified intervals (in milliseconds).
	 *
	 * @param callback - The function that will be executed.
	 * @param intervalMilliseconds - The intervals (in milliseconds) on how often to execute the code.
	 * @param args - The arguments that will be forwarded to the function
	 *
	 * @returns number identifier of async function.
	 */
	setInterval(callback: (handle: number) => void, intervalMilliseconds: number, ...args: any[]): number;

	/**
	 * Method that used to clear a timer set with the {@link setInterval} method.
	 */
	clearInterval(handle: number): void;
}

/**
 * Function that used to call a function or evaluates an expression after a specified number of milliseconds.
 *
 * @param callback - The function that will be executed.
 * @param timeoutMilliseconds - The number of milliseconds to wait before executing the code.
 * @param args - The arguments that will be forwarded to the function
 *
 * @returns number identifier of async function.
 */
declare function setTimeout(callback: () => void, timeoutMilliseconds: number, ...args: any[]): number;

/**
 * Function that used to clear a timer set with the {@link setTimeout} function.
 */
declare function clearTimeout(handle: number): void;

/**
 * Function that used to call a function or evaluates an expression at specified intervals (in milliseconds).
 *
 * @param callback - The function that will be executed.
 * @param intervalMilliseconds - The intervals (in milliseconds) on how often to execute the code.
 * @param args - The arguments that will be forwarded to the function
 *
 * @returns number identifier of async function.
 */
declare function setInterval(callback: () => void, intervalMilliseconds: number, ...args: any[]): number;

/**
 * Function that used to clear a timer set with the {@link setInterval} function.
 */
declare function clearInterval(handle: number): void;

/**
 * Global function that loads a file from a package.
 *
 * @param packageId - Identifier of the package containing the file.
 * @param path - Path to the file inside the package.
 * @returns Module exports object for `.js` files, parsed value for `.json` files, or `Uint8Array` with raw file bytes for any other file.
 */
declare function require<T = any>(packageId: string, path: string): T;
