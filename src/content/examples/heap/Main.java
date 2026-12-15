import java.util.Arrays;

public class Main {
    static void sift(int[] a, int root, int size) {
        while (root < size / 2) {
            int child = 2 * root + 1;
            if (child + 1 < size && a[child + 1] > a[child]) {
                child++;
            }
            if (a[root] >= a[child]) break;
            swap(a, root, child);
            root = child;
        }
    }

    static void heapSort(int[] a) {
        int n = a.length;
        for (int i = n / 2 - 1; i >= 0; i--) {
            sift(a, i, n);
        }
        for (int end = n - 1; end > 0; end--) {
            swap(a, 0, end);
            sift(a, 0, end);
        }
    }

    static void swap(int[] a, int i, int j) {
        int temp = a[i];
        a[i] = a[j];
        a[j] = temp;
    }

    public static void main(String[] args) {
        int[] values = {3, 9, 7, 1, 2};
        heapSort(values);
        System.out.println(Arrays.toString(values));
    }
}
