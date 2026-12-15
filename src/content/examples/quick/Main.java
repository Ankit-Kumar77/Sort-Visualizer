import java.util.Arrays;

public class Main {
    static void quickRange(int[] a, int lo, int hi) {
        if (lo >= hi) return;
        int pivot = a[hi];
        int p = lo;
        for (int j = lo; j < hi; j++) {
            if (a[j] < pivot) {
                if (p != j) swap(a, p, j);
                p++;
            }
        }
        if (p != hi) swap(a, p, hi);
        quickRange(a, lo, p - 1);
        quickRange(a, p + 1, hi);
    }

    static void quickSort(int[] a) {
        quickRange(a, 0, a.length - 1);
    }

    static void swap(int[] a, int i, int j) {
        int temp = a[i];
        a[i] = a[j];
        a[j] = temp;
    }

    public static void main(String[] args) {
        int[] values = {1, 2, 3, 4, 5};
        quickSort(values);
        System.out.println(Arrays.toString(values));
    }
}
