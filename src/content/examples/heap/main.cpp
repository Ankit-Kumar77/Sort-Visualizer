#include <iostream>
#include <utility>
#include <vector>

void sift(std::vector<int>& a, int root, int size) {
    while (root < size / 2) {
        int child = 2 * root + 1;
        if (child + 1 < size && a[child + 1] > a[child]) {
            child++;
        }
        if (a[root] >= a[child]) break;
        std::swap(a[root], a[child]);
        root = child;
    }
}

void heapSort(std::vector<int>& a) {
    int n = static_cast<int>(a.size());
    for (int i = n / 2 - 1; i >= 0; i--) {
        sift(a, i, n);
    }
    for (int end = n - 1; end > 0; end--) {
        std::swap(a[0], a[end]);
        sift(a, 0, end);
    }
}

int main() {
    std::vector<int> values = {3, 9, 7, 1, 2};
    heapSort(values);
    for (int value : values) {
        std::cout << value << ' ';
    }
    std::cout << '\n';
}
