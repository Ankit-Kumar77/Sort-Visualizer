import java.util.Arrays;
import java.util.ArrayList;
import java.util.List;

public class Main {
    static void radixSort(int[] a) {
        // Use nonnegative integers.
        int largest = 0;
        for (int value : a) {
            if (value > largest) largest = value;
        }
        for (long place = 1; place <= largest; place *= 10) {
            List<List<Integer>> buckets = new ArrayList<>();
            for (int i = 0; i < 10; i++) {
                buckets.add(new ArrayList<>());
            }
            for (int value : a) {
                int digit = (int) ((value / place) % 10);
                buckets.get(digit).add(value);
            }
            int i = 0;
            for (List<Integer> bucket : buckets) {
                for (int value : bucket) {
                    a[i++] = value;
                }
            }
        }
    }

    public static void main(String[] args) {
        int[] values = {21, 13, 12, 22};
        radixSort(values);
        System.out.println(Arrays.toString(values));
    }
}
