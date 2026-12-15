import java.util.Arrays;

public class Main {
    static void countingSort(int[] a) {
        // Use nonnegative integers with a small key range.
        int largest = 0;
        for (int value : a) {
            if (value > largest) largest = value;
        }
        int[] counts = new int[largest + 1];
        for (int value : a) counts[value]++;
        for (int k = 1; k <= largest; k++) {
            counts[k] += counts[k - 1];
        }

        int n = a.length;
        int[] output = new int[n];
        for (int i = n - 1; i >= 0; i--) {
            output[--counts[a[i]]] = a[i];
        }
        for (int i = 0; i < n; i++) {
            a[i] = output[i];
        }
    }

    public static void main(String[] args) {
        int[] values = {3, 1, 2, 3, 1};
        countingSort(values);
        System.out.println(Arrays.toString(values));
    }
}
