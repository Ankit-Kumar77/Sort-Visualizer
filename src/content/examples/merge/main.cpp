#include <iostream>
#include <vector>

void mergeRange(std::vector<int>& a, int lo, int hi) {
    if (hi - lo <= 1) return;
    int mid = lo + (hi - lo) / 2;
    mergeRange(a, lo, mid);
    mergeRange(a, mid, hi);

    std::vector<int> merged(hi - lo);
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

void mergeSort(std::vector<int>& a) {
    mergeRange(a, 0, static_cast<int>(a.size()));
}

int main() {
    std::vector<int> values = {2, 8, 3, 5};
    mergeSort(values);
    for (int value : values) {
        std::cout << value << ' ';
    }
    std::cout << '\n';
}
