#include <bits/stdc++.h>
using namespace std;
int main(){
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin>>t;
    while(t--){
        int a,b,c,d;
        cin>>a>>b>>c>>d;
        c-=a;
        d-=b;
        if(a>=b){
            if(a>2*b+2){
                cout<<"NO"<<endl;
                continue;
            }
        }
        else{
            if(b>2*a+2){
                cout<<"NO"<<endl;
            }
        }
        if(c>=d){
            if(c>2*d+2){
                cout<<"NO"<<endl;
                continue;
            }
        }
        else{
            if(d>2*c+2){
                cout<<"NO"<<endl;
                continue;
            }
        }
        cout<<"YES"<<endl;
    }
    return 0;
}
