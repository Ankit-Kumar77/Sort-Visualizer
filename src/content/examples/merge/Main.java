import java.util.Arrays;

public class Main {
    static void mergeRange(int[] a, int lo, int hi) {
        if (hi - lo <= 1) return;
        int mid = lo + (hi - lo) / 2;
        mergeRange(a, lo, mid);
        mergeRange(a, mid, hi);

        int[] merged = new int[hi - lo];
        int i = lo, j = mid, k = 0;
        while (i < mid && j < hi) {
            if (a[i] <= a[j]) {
                merged[k++] = a[i++];
            } else {
                merged[k++] = a[j++];
            }
        }
        while (i < mid) merged[k++] = a[i++];
        while (j < hi) merged[k++] = a[j++];
        for (int pos = lo; pos < hi; pos++) {
            a[pos] = merged[pos - lo];
        }
    }

    static void mergeSort(int[] a) {
        mergeRange(a, 0, a.length);
    }

    public static void main(String[] args) {
        int[] values = {2, 8, 3, 5};
        mergeSort(values);
        System.out.println(Arrays.toString(values));
    }
}
